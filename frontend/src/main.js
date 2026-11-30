import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

<<<<<<< Updated upstream
createApp(App).use(router).mount('#app')
=======
import '../styles/style_geral.css'

createApp(App)
  .use(router)
  .mount('#app')
>>>>>>> Stashed changes
