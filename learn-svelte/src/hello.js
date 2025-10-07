import { mount } from 'svelte'
import './app.css'
import HelloWorld from "./lib/HelloWorld.svelte"


const app = mount(HelloWorld, {
  target: document.getElementById('app'),
})

export default app
