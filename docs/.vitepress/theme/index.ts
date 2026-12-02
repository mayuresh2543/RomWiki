import DefaultTheme from 'vitepress/theme'
import LiveRomCard from './components/LiveRomCard.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('LiveRomCard', LiveRomCard)
  }
}
