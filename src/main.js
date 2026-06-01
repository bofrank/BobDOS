/**
 * Main Application Entry Point
 * 
 * This file initializes the Vue.js application and configures global settings
 * based on the environment (development vs. production).
 */

// Import the main Vue library
import Vue from 'vue'

// Import the root App component
import App from './App.vue'

/**
 * Configure Vue.js Global Settings
 */

// Disable production tip banner in browser console
// This removes the "You are running Vue in development mode" message in production
Vue.config.productionTip = false

// Enable Vue DevTools extension only in development mode
// DevTools allow developers to inspect component data and state, useful for debugging
Vue.config.devtools = process.env.NODE_ENV === 'development'

/**
 * Production Environment Configuration
 * These settings only apply when the app is built for production
 */

// Configure global error handler for production
// Catches any unhandled Vue errors and prevents white screen of death
if (process.env.NODE_ENV === 'production') {
  Vue.config.errorHandler = (err, vm, info) => {
    // Log the error to console for debugging
    console.error('Vue Error:', err, info)
    
    // Optional: Send error to external error tracking service
    // Examples: Sentry, LogRocket, Bugsnag
    // errorTrackingService.captureException(err)
  }
}

// Suppress Vue warnings in production
// Vue normally outputs warnings about deprecated features or common mistakes
// In production, we set warn handler to null to prevent console spam 
if (process.env.NODE_ENV === 'production') {
  Vue.config.warnHandler = () => null
}

/**
 * Initialize Vue Application
 * 
 * Creates a new Vue instance and:
 * 1. Renders the root App component
 * 2. Mounts it to the #app element in index.html
 */
new Vue({
  render: h => h(App),  // Render function that creates the App component
}).$mount('#app')      // Mount the Vue instance to the DOM element with id="app"
