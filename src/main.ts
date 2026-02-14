import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import router from '@/router'
import '@fortawesome/fontawesome-free/css/all.min.css'

import 'bulma/css/bulma.min.css'
import vuetify from './plugins/vuetify'

const pinia = createPinia()

createApp(App).use(pinia).use(router).use(vuetify).mount('#app')
