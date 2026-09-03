<template>
  <div>
    <button @click="findSite" :disabled="loading">
      {{ loading ? 'Loading...' : 'Find a Random Site with Data' }}
    </button>
    <div v-if="error" class="error">{{ error }}</div>
    <div class="scrapings" v-html="scrapings"></div>
    <text-analytics :initialCounter="initialCounter" :siteData="scrapings"></text-analytics>
  </div>
</template>

<script>
    import TextAnalytics from './TextAnalytics.vue'
    export default {
        name: 'ScrapeSite',
        components: {
            TextAnalytics
        },
        data() {
            return {
                scrapings: '<div>Azure Cognitive Services Text Analysis</div>',
                initialCounter: 'from parent',
                loading: false,
                error: null
            }
        },
        methods: {
            findSite: function() {
                const randomDomain = this.randomString(3, 'abcdefghijklmnopqrstuvwxyz') + '.com';
                this.getSiteData(randomDomain);
            },
            randomString: function(length, chars) {
                var result = '';
                for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];
                return result;
            },
            getSiteData: function(address) {
                this.loading = true;
                this.error = null;
                // Call YOUR backend API instead
                fetch(`/api/scrape?domain=${encodeURIComponent(domain)}`)
                    .then(response => response.json())
                    .then(data => {
                        this.scrapings = data.content.substr(0, 5000);
                    })
                    .catch(err => {
                        this.error = err.message;
                        this.scrapings = '<div>Error loading site</div>';
                    })
            .finally(() => { this.loading = false; });
            },
            evaluateScrapings: function(html){
                //if the site is useless then find a different site
                //TODO: put useless site in db to avoid next time
                //use Runway ML 
                if(html.length < 1000){
                    this.findSite();
                }
            }

        }
    }
</script>
