import { html } from './lib/html.js'
import { startOffline } from './lib/offline.js'
import { loadState } from './lib/store.js'
import { App } from './ui/App.js'
import { render } from './vendor/preact.js'

await loadState()
render(html`<${App} />`, document.getElementById('root'))
void startOffline()
