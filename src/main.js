import Vue from 'vue'
import App from './App.vue'

// Configure Vue based on environment
Vue.config.productionTip = false
Vue.config.devtools = process.env.NODE_ENV === 'development'

// Error handling for production
if (process.env.NODE_ENV === 'production') {
  Vue.config.errorHandler = (err, vm, info) => {
    console.error('Vue Error:', err, info)
    // Optionally send to error tracking service
  }
}

// Suppress Vue warnings in production
if (process.env.NODE_ENV === 'production') {
  Vue.config.warnHandler = () => null
}

new Vue({
  render: h => h(App),
}).$mount('#app')
