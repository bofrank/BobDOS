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
/**
 * TextAnalytics Component
 * 
 * This Vue component integrates with Azure Cognitive Services Text Analytics API
 * to extract named entities (people, locations, dates) from web content.
 * It then uses these entities to generate an artwork title and redirect to
 * Google Image Search for relevant line art SVG results.
 * 
 * Features:
 * - Accepts scraped website content as a prop
 * - Calls Azure Text Analytics Named Entity Recognition (NER) API
 * - Extracts and processes entities (PERSON, LOCATION, DATE_TIME)
 * - Generates creative artwork titles from extracted entities
 * - Provides loading and error states for API requests
 */
export default {
  name: 'TextAnalytics',
  
  // Props received from parent component
  props: {
    initialCounter: Number,    // Counter value passed from parent component for testing
    siteData: String           // HTML/text content extracted from a scraped website
  },
  
  // Component's local reactive data
  data() {
    return {
      count: 0,                // Local counter for testing button clicks
      results: null,           // Store API response data from Azure Text Analytics
      title: '',               // Generated artwork title based on extracted entities
      loading: false,          // Boolean flag to track if API request is in progress
      error: null,             // Error message if API call fails
      
      // Azure Cognitive Services configuration
      // These values come from environment variables (.env file)
      endpoint: process.env.VUE_APP_AZURE_ENDPOINT || 'https://artintelligence.cognitiveservices.azure.com/',
      subscriptionKey: process.env.VUE_APP_AZURE_KEY
    }
  },
  
  methods: {
    /**
     * getData() - Async method to fetch and process data from Azure Text Analytics API
     * 
     * Workflow:
     * 1. Sets loading state to true and clears previous results
     * 2. Validates that Azure subscription key is configured
     * 3. Prepares text data for API (limited to 5000 chars per API constraints)
     * 4. Calls Azure Text Analytics Named Entity Recognition endpoint
     * 5. Parses JSON response and stores extracted entities
     * 6. Calls constructTitle() to generate artwork title from entities
     * 7. Handles errors with user-friendly error messages
     * 8. Sets loading state to false when complete
     */
    async getData() {
      // Enable loading indicator and clear previous state
      this.loading = true;
      this.error = null;
      this.results = null;

      try {
        // Validate that Azure subscription key is configured in environment
        if (!this.subscriptionKey) {
          throw new Error('Azure subscription key is not configured');
        }

        // Prepare documents array for Azure Text Analytics API
        // The API expects an array of documents with id, language, and text
        const documents = {
          documents: [
            {
              id: '1',                                    // Unique document identifier
              language: 'en',                            // Document language code
              text: this.siteData.substring(0, 5000)    // Limit to 5000 chars (API limit)
            }
          ]
        };

        // Make HTTP POST request to Azure Text Analytics Named Entity Recognition endpoint
        // This API extracts named entities like PERSON, LOCATION, DATE_TIME, etc.
        const response = await fetch(
          this.endpoint + '/text/analytics/v3.1/entities/recognition/general',
          {
            method: 'POST',
            headers: {
              'Ocp-Apim-Subscription-Key': this.subscriptionKey,  // Azure API authentication
              'Content-Type': 'application/json'                  // Request body format
            },
            body: JSON.stringify(documents)  // Convert documents object to JSON string
          }
        );

        // Check if API response status indicates success (200-299)
        if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        // Parse JSON response from Azure API
        const data = await response.json();
        // Store the results array (contains extracted entities for each document)
        this.results = data.documents;
        
        // Generate creative artwork title from the extracted entities
        this.constructTitle();
      } 
      catch (error) {
        // Catch any errors (network, validation, API errors) and display to user
        this.error = `Error: ${error.message}`;
        // Also log to browser console for debugging
        console.error('Text Analytics Error:', error);
      } 
      finally {
        // Always disable loading indicator when request completes (success or failure)
        this.loading = false;
      }
    },

    /**
     * constructTitle() - Generate an artwork title from extracted entities
     * 
     * Entity Priority Order:
     * 1. First PERSON entity found (primary subject)
     * 2. First LOCATION entity found (where the subject is)
     * 3. First DATE_TIME entity found (when the subject/action occurred)
     * 
     * Example outputs:
     * - "Napoleon in France 1804"
     * - "Marie Antoinette in Versailles"
     * - "Leonardo da Vinci Renaissance"
     * 
     * After title generation, redirects to Google Image Search for line art SVG results
     * using the generated title as the search query
     */
    constructTitle() {
      // Extract the entities array from the first (and only) document result
      const entities = this.results[0].entities;
      
      // Temporary array to store selected entities for the title
      let tempArray = [];
      
      // Flags to ensure we only use one entity of each type (no duplicates)
      let personIdentified = false;
      let locationIdentified = false;
      let dateTimeIdentified = false;

      // Iterate through all extracted entities to build the title
      for (const entity of entities) {
        // Add first PERSON entity found (e.g., "Napoleon", "Marie Curie")
        if (entity.category === 'PERSON' && !personIdentified) {
          personIdentified = true;
          // Add " in " connector if location will follow, otherwise no connector
          tempArray.push(entity.text + (locationIdentified ? '' : ' in '));
        } 
        // Add first LOCATION entity found (e.g., "France", "Egypt", "London")
        else if (entity.category === 'LOCATION' && !locationIdentified) {
          locationIdentified = true;
          tempArray.push(entity.text);
        } 
        // Add first DATE_TIME entity found (e.g., "1804", "Renaissance", "July 14, 1789")
        else if (entity.category === 'DATE_TIME' && !dateTimeIdentified) {
          dateTimeIdentified = true;
          tempArray.push(entity.text);
        } 
        // Fallback: if no standard entities matched and we have only one entity, use it
        // This handles cases where content has unusual entities
        else if (tempArray.length === 0 && entities.length === 1) {
          tempArray.push(entity.text);
        }
      }

      // Combine selected entities into a single title string with spaces
      this.title = tempArray.join(' ');

      // If a title was successfully generated, redirect to Google Image Search
      // This searches for line art images matching the generated title
      if (this.title) {
        // Construct Google Image Search URL with:
        // - q: search query (the generated title with " svg" appended)
        // - tbm=isch: image search mode
        // - tbs=itp:lineart: filter for line art images
        window.location = `https://www.google.com/search?q=${encodeURIComponent(this.title)}%20svg&tbm=isch&tbs=itp:lineart`;
      }
    }
  }
}
</script>

<style scoped>
/* Loading state styling - displays while API request is in progress */
/* Blue color indicates neutral "in-progress" status */
.loading {
  color: #0066cc;
  font-weight: bold;
  margin-top: 20px;
}

/* Error state styling - clearly visible error notification */
/* Red background with light red background provides high contrast for visibility */
.error {
  color: #d32f2f;              /* Dark red text */
  background-color: #ffebee;   /* Light red background */
  padding: 15px;               /* Inner spacing */
  border-radius: 4px;          /* Slightly rounded corners */
  margin-top: 20px;
}

/* Styling for the generated artwork title result display */
/* Larger font and bold to emphasize the final generated title */
.title-result {
  margin-top: 20px;
  font-size: 16px;
  font-weight: bold;
  color: #2c3e51;              /* Dark slate color for professional appearance */
}
</style>
