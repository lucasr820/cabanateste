import { createApp, createSSRApp } from 'vue'
import '@fontsource-variable/jost'
import './assets/main.css'
import App from './App.vue'

const alvo = document.getElementById('app')
// No build a página já vem pronta no HTML; em desenvolvimento ela começa vazia.
const criar = alvo.firstElementChild ? createSSRApp : createApp
criar(App).mount(alvo)
