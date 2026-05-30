<template>
  <div>
    <!-- Display the initial counter value passed from parent -->
    <div>
      initialCounter = {{ initialCounter }}
    </div>
    <!-- Simple counter button for testing -->
    <button v-on:click="count++">You clicked me {{ count }} times.</button>
    <br />
    <!-- Button to trigger Azure Text Analytics API call -->
    <button v-on:click="getData">Get Data</button>
    
    <!-- Loading indicator shown while API request is in progress -->
    <div v-if="loading" class="loading">Loading...</div>
    
    <!-- Error message display if API call fails -->
    <div v-if="error" class="error">{{ error }}</div>
    
    <!-- Display results from Azure Text Analytics -->
    <div v-if="results">
      <h3>Results:</h3>
      <!-- Loop through extracted entities and display their type and name -->
      <div v-for="entity in results[0].entities" :key="entity.name">
        Type: {{ entity.type }} | Name: {{ entity.name }}
      </div>
      <!-- Display the AI-generated artwork title -->
      <div class="title-result">
        ArtIntelligence has generated the artwork title "{{ title }}"
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TextAnalytics',
  // Props received from parent component
  props: {
    initialCounter: Number,    // Counter value from parent
    siteData: String          // HTML/text content from scraped website
  },
  data() {
    return {
      count: 0,                // Local counter for testing clicks
      results: null,           // Store results from Azure API
      title: '',               // Generated artwork title
      loading: false,          // Track loading state during API call
      error: null,             // Store error messages
      // Azure Cognitive Services configuration
      endpoint: process.env.VUE_APP_AZURE_ENDPOINT || 'https://artintelligence.cognitiveservices.azure.com/',
      subscriptionKey: process.env.VUE_APP_AZURE_KEY
    }
  },
  methods: {
    /**
     * Fetch data from Azure Text Analytics API to extract named entities
     * from the scraped website content (PERSON, LOCATION, DATE_TIME, etc.)
     */
    async getData() {
      this.loading = true;
      this.error = null;
      this.results = null;

      try {
        // Validate that Azure subscription key is configured
        if (!this.subscriptionKey) {
          throw new Error('Azure subscription key is not configured');
        }

        // Prepare documents for Azure Text Analytics API
        // Limit text to 5000 characters as per API constraints
        const documents = {
          documents: [
            {
              id: '1',
              language: 'en',
              text: this.siteData.substring(0, 5000)
            }
          ]
        };

        // Call Azure Text Analytics Named Entity Recognition API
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

        // Handle API errors
        if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        // Parse and store the results
        const data = await response.json();
        this.results = data.documents;
        
        // Generate artwork title from extracted entities
        this.constructTitle();
      } catch (error) {
        this.error = `Error: ${error.message}`;
        console.error('Text Analytics Error:', error);
      } finally {
        this.loading = false;
      }
    },

    /**
     * Construct an artwork title by combining extracted entities
     * Priority: PERSON + LOCATION + DATE_TIME
     * Then redirects to Google Image Search for SVG results
     */
    constructTitle() {
      const entities = this.results[0].entities;
      let tempArray = [];
      let personIdentified = false;
      let locationIdentified = false;
      let dateTimeIdentified = false;

      // Extract entities in priority order
      for (const entity of entities) {
        // Add first PERSON entity found
        if (entity.category === 'PERSON' && !personIdentified) {
          personIdentified = true;
          tempArray.push(entity.text + (locationIdentified ? '' : ' in '));
        } 
        // Add first LOCATION entity found
        else if (entity.category === 'LOCATION' && !locationIdentified) {
          locationIdentified = true;
          tempArray.push(entity.text);
        } 
        // Add first DATE_TIME entity found
        else if (entity.category === 'DATE_TIME' && !dateTimeIdentified) {
          dateTimeIdentified = true;
          tempArray.push(entity.text);
        } 
        // Fallback: if no entities matched and only one entity exists, use it
        else if (tempArray.length === 0 && entities.length === 1) {
          tempArray.push(entity.text);
        }
      }

      // Combine entities into final title
      this.title = tempArray.join(' ');

      // Redirect to Google Image Search for SVG artwork
      // Searches for "title svg" with lineart filter to find relevant line art
      if (this.title) {
        window.location = `https://www.google.com/search?q=${encodeURIComponent(this.title)}%20svg&tbm=isch&tbs=itp:lineart`;
      }
    }
  }
}
</script>

<style scoped>
/* Loading state styling - blue text with emphasis */
.loading {
  color: #0066cc;
  font-weight: bold;
  margin-top: 20px;
}

/* Error state styling - red background with error text color */
.error {
  color: #d32f2f;
  background-color: #ffebee;
  padding: 15px;
  border-radius: 4px;
  margin-top: 20px;
}

/* Styling for the generated artwork title result */
.title-result {
  margin-top: 20px;
  font-size: 16px;
  font-weight: bold;
  color: #2c3e51;
}
</style>
