<template>
  <div id="app">
    <div>
      <animation-display></animation-display>
    </div>
    <div>
      <scrape-site @data-scraped="handleScrapedData"></scrape-site>
    </div>  
    <div v-if="dataDisplay" class="results">
      <h3>Results:</h3>
      <pre>{{ dataDisplay }}</pre>
    </div>
    <div v-if="loading" class="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
  </div>
</template>

<script>
import ScrapeSite from './components/ScrapeSite.vue'
import AnimationDisplay from './components/AnimationDisplay.vue'

export default {
  name: 'app',
  data() {
    return {
      dataDisplay: null,
      loading: false,
      error: null,
      endpoint: process.env.VUE_APP_AZURE_ENDPOINT || 'https://artintelligence.cognitiveservices.azure.com/',
      path: '/text/analytics/v2.1/entities',
      subscription_key: process.env.VUE_APP_AZURE_KEY
    }
  },
  components: {
    ScrapeSite,
    AnimationDisplay
  },
  methods: {
    handleScrapedData(dataText) {
      this.textAnalytics(dataText);
    },
    textAnalytics(dataText) {
      const documents = {
        documents: [
          { 
            id: '1', 
            language: 'en', 
            text: dataText.substr(0, 5000) 
          }
        ]
      };
      this.get_entities(documents);
    },
    async get_entities(documents) {
      this.loading = true;
      this.error = null;
      this.dataDisplay = null;
      
      try {
        if (!this.subscription_key) {
          throw new Error('Azure subscription key is not configured. Please set VUE_APP_AZURE_KEY in your .env.local file');
        }

        const response = await fetch(this.endpoint + this.path, {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': this.subscription_key,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(documents)
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();
        this.dataDisplay = JSON.stringify(result, null, 2);
      } catch (error) {
        this.error = `Error: ${error.message}`;
        console.error('Text Analytics Error:', error);
      } finally {
        this.loading = false;
      }
    }
  },
  mounted() {
    if (!this.subscription_key) {
      console.warn('Azure subscription key not found. Please configure VUE_APP_AZURE_KEY in your .env.local file');
    }
  }
}
</script>

<style scoped>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e51;
  margin: 50px;
}

.loading {
  color: #0066cc;
  font-weight: bold;
  margin-top: 20px;
}

.error {
  color: #d32f2f;
  background-color: #ffebee;
  padding: 15px;
  border-radius: 4px;
  margin-top: 20px;
}

.results {
  text-align: left;
  background-color: #f5f5f5;
  padding: 20px;
  border-radius: 4px;
  margin-top: 20px;
  overflow-x: auto;
}

.results pre {
  font-size: 12px;
  line-height: 1.4;
  color: #333;
}

.results h3 {
  margin-top: 0;
  color: #2c3e51;
}
</style>
