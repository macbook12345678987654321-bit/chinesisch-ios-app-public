"""Spricht Sätze mit Kokoro-82M-v1.1-zh und prüft jede Aufnahme mit einer Spracherkennung. Wird von build-speech.js aufgerufen.

Eingabe: Auftragsliste (JSON) mit {id, text, voice, words: [[{base, tone}], ...] und Satzzeichen als Text}.
Das Pinyin kommt aus dem Kurs, das Modell muss also keine Aussprache raten.
"""
import json, os, re, subprocess, sys
import numpy as np
import onnxruntime as ort
import sherpa_onnx
from scipy.signal import resample_poly
from concurrent.futures import ThreadPoolExecutor
from pypinyin import lazy_pinyin, Style
from pypinyin.contrib.tone_convert import to_finals, to_initials

KOKORO, ASR, OUT = '.cache/kokoro', '.cache/sensevoice', '.cache/speech'
# Zeichensatz des Modells (misaki/zh_frontend.py, Apache 2.0)
MAP = {"b":"ㄅ","p":"ㄆ","m":"ㄇ","f":"ㄈ","d":"ㄉ","t":"ㄊ","n":"ㄋ","l":"ㄌ","g":"ㄍ","k":"ㄎ","h":"ㄏ","j":"ㄐ","q":"ㄑ","x":"ㄒ","zh":"ㄓ","ch":"ㄔ","sh":"ㄕ","r":"ㄖ","z":"ㄗ","c":"ㄘ","s":"ㄙ","a":"ㄚ","o":"ㄛ","e":"ㄜ","ie":"ㄝ","ai":"ㄞ","ei":"ㄟ","ao":"ㄠ","ou":"ㄡ","an":"ㄢ","en":"ㄣ","ang":"ㄤ","eng":"ㄥ","er":"ㄦ","i":"ㄧ","u":"ㄨ","v":"ㄩ","ii":"ㄭ","iii":"十","ve":"月","ia":"压","ian":"言","iang":"阳","iao":"要","in":"阴","ing":"应","iong":"用","iou":"又","ong":"中","ua":"穵","uai":"外","uan":"万","uang":"王","uei":"为","uen":"文","ueng":"瓮","uo":"我","van":"元","vn":"云"}
VOCAB = json.load(open(f'{KOKORO}/tokenizer.json'))['model']['vocab']

def syllable(base, tone):
    erhua = len(base) > 2 and base.endswith('r')
    if erhua: base = base[:-1]
    ini, fin = to_initials(base), to_finals(base).replace('ü', 'v')
    if fin == 'i': fin = 'ii' if ini in ('z', 'c', 's') else 'iii' if ini in ('zh', 'ch', 'sh', 'r') else 'i'
    return (MAP[ini] if ini else '') + MAP[fin] + ('R' if erhua else '') + str(tone)

def phonemes(words):
    out = ''
    for w in words:
        if isinstance(w, str): out += w
        else: out += ('/' if out and out[-1] in '12345' else '') + ''.join(syllable(s['base'], s['tone']) for s in w)
    return out

_voices = {}
def style(name, n):
    if name not in _voices: _voices[name] = np.fromfile(f'{KOKORO}/voices/{name}.bin', dtype=np.float32).reshape(-1, 1, 256)
    return _voices[name][min(n, 509)]

def session(threads):
    o = ort.SessionOptions(); o.intra_op_num_threads = threads
    return ort.InferenceSession(f'{KOKORO}/model.onnx', o, providers=['CPUExecutionProvider'])

def speak(model, words, voice, speed):
    ids = [VOCAB[c] for c in phonemes(words)]
    wav = model.run(['waveform'], {'input_ids': np.array([[0, *ids, 0]], dtype=np.int64), 'style': style(voice, len(ids)), 'speed': np.array([speed], dtype=np.float32)})[0]
    return np.asarray(wav, dtype=np.float32).reshape(-1)

def recognizer():
    return sherpa_onnx.OfflineRecognizer.from_sense_voice(model=f'{ASR}/model.int8.onnx', tokens=f'{ASR}/tokens.txt', language='zh', use_itn=False, num_threads=1)

def hear(rec, wav):
    s = rec.create_stream(); s.accept_waveform(16000, np.pad(resample_poly(wav, 2, 3).astype(np.float32), 3200)); rec.decode_stream(s)
    return re.sub(r'[^\u4e00-\u9fff]', '', s.result.text)

def sounds(text):
    text = re.sub(r'[^\u4e00-\u9fff]|儿', '', text)
    # 的, 地 und 得 klingen gleich, die Erkennung verwechselt sie beim Schreiben
    return ['de' if c in '的地得' else p for c, p in zip(text, lazy_pinyin(text, style=Style.NORMAL))]

def distance(a, b):
    row = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        prev, row[0] = row[0], i
        for j, y in enumerate(b, 1): prev, row[j] = row[j], min(row[j] + 1, row[j - 1] + 1, prev + (x != y))
    return row[-1]

def save(wav, file):
    # Feste Bitrate ohne Kopfdaten: 96 Byte sind genau 24 ms. So lassen sich Aufnahmen aneinanderhängen und die Dauer aus der Länge ablesen.
    trim = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '24000', '-ac', '1', '-i', 'pipe:', '-af', f'{trim},areverse,{trim},areverse,loudnorm=I=-18:TP=-2',
                    '-ar', '24000', '-ac', '1', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', '-reservoir', '0', '-map_metadata', '-1', '-f', 'mp3', file], input=wav.tobytes(), check=True)

def main():
    def todo(j):
        file = f"{OUT}/{j['id']}.json"
        if not os.path.exists(file): return True
        note = json.load(open(file)); return note['fehler'] > 0 and not note.get('nochmal')
    jobs = [j for j in json.load(open(sys.argv[1])) if todo(j)]
    os.makedirs(OUT, exist_ok=True)
    n = os.cpu_count() or 2
    def work(k):
        model, rec = session(1), recognizer()
        for j in jobs[k::n]:
            want, best = sounds(j['text']), None
            # Klingt etwas undeutlich, noch einmal mit anderem Tempo; die beste Fassung zählt.
            tries = [(j['voice'], s) for s in (j.get('speed', 0.9), 0.8, 1.0, 0.7)]
            # Bleibt es undeutlich: weitere Tempi, bei Wörtern und Einzelsätzen (ohne feste Rolle) auch andere Stimmen.
            tries += [(v, s) for v in j.get('alt', []) for s in (0.8, 0.9, 0.7)] + [(j['voice'], s) for s in (0.95, 0.75, 1.1, 0.85, 0.65)]
            for voice, speed in tries:
                wav = speak(model, j['words'], voice, speed); got = hear(rec, wav); d = distance(want, sounds(got))
                if best is None or d < best[0]: best = (d, speed, got, wav, voice)
                if not d: break
            save(best[3], f"{OUT}/{j['id']}.mp3")
            json.dump({'text': j['text'], 'voice': best[4], 'nochmal': True, 'fehler': best[0], 'tempo': best[1], 'gehört': best[2], 'silben': len(want)}, open(f"{OUT}/{j['id']}.json", 'w'), ensure_ascii=False)
    with ThreadPoolExecutor(n) as ex: list(ex.map(work, range(n)))

if __name__ == '__main__': main()
