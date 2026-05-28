<template>
  <div>
    <div>
      initialCounter = {{ initialCounter }}
    </div>
    <button v-on:click="count++">You clicked me {{ count }} times.</button>
    <br />
    <button v-on:click="getData">Get Data</button>
    <div v-if="loading" class="loading">Loading...</div>
    <div v-if="error" class="error">{{ error }}</div>
    <div v-if="results">
      <h3>Results:</h3>
      <div v-for="entity in results[0].entities" :key="entity.name">
        Type: {{ entity.type }} | Name: {{ entity.name }}
      </div>
      <div class="title-result">
        ArtIntelligence has generated the artwork title "{{ title }}"
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TextAnalytics',
  props: {
    initialCounter: Number,
    siteData: String
  },
  data() {
    return {
      count: 0,
      results: null,
      title: '',
      loading: false,
      error: null,
      endpoint: process.env.VUE_APP_AZURE_ENDPOINT || 'https://artintelligence.cognitiveservices.azure.com/',
      subscriptionKey: process.env.VUE_APP_AZURE_KEY
    }
  },
  methods: {
    async getData() {
      this.loading = true;
      this.error = null;
      this.results = null;

      try {
        if (!this.subscriptionKey) {
          throw new Error('Azure subscription key is not configured');
        }

        const documents = {
          documents: [
            {
              id: '1',
              language: 'en',
              text: this.siteData.substring(0, 5000)
            }
          ]
        };

        const response = await fetch(
          this.endpoint + '/text/analytics/v3.1/entities/recognition/general',
          {
            method: 'POST',
            headers: {
              'Ocp-Apim-Subscription-Key': this.subscriptionKey,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(documents)
          }
        );

        if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        this.results = data.documents;
        this.constructTitle();
      } catch (error) {
        this.error = `Error: ${error.message}`;
        console.error('Text Analytics Error:', error);
      } finally {
        this.loading = false;
      }
    },

    constructTitle() {
      const entities = this.results[0].entities;
      let tempArray = [];
      let personIdentified = false;
      let locationIdentified = false;
      let dateTimeIdentified = false;

      for (const entity of entities) {
        if (entity.category === 'PERSON' && !personIdentified) {
          personIdentified = true;
          tempArray.push(entity.text + (locationIdentified ? '' : ' in '));
        } else if (entity.category === 'LOCATION' && !locationIdentified) {
          locationIdentified = true;
          tempArray.push(entity.text);
        } else if (entity.category === 'DATE_TIME' && !dateTimeIdentified) {
          dateTimeIdentified = true;
          tempArray.push(entity.text);
        } else if (tempArray.length === 0 && entities.length === 1) {
          tempArray.push(entity.text);
        }
      }

      this.title = tempArray.join(' ');

      // Redirect to image search
      if (this.title) {
        window.location = `https://www.google.com/search?q=${encodeURIComponent(this.title)}%20svg&tbm=isch&tbs=itp:lineart`;
      }
    }
  }
}
</script>

<style scoped>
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

.title-result {
  margin-top: 20px;
  font-size: 16px;
  font-weight: bold;
  color: #2c3e51;
}
</style>
