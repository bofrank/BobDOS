<template>
  <div>
    <button v-on:click="getSiteData">Scrape Random Site</button>
    <div>
      scrapings = {{ scrapings }}
    </div>
    <div>
        <text-analytics :initialCounter="initialCounter"></text-analytics>
    </div>
  </div>
</template>

<script>
    import TextAnalytics from './TextAnalytics.vue'
    const request = require('request');
    const cheerio = require('cheerio');
    export default {
        name: 'ScrapeSite',
        components: {
            TextAnalytics
        },
        data() {
            return {
                document: '',
                scrapings: 'this is from the parent',
                initialCounter: 'this is also from the parent'
            }
        },
        methods: {
            getSiteData: function() {

                request('https://cors-anywhere.herokuapp.com/http://bofrank.com', (error, response, html) => {
                    if (!error && response.statusCode == 200) {
                        const $ = cheerio.load(html);
                        const siteHeading = $('body');
                        this.scrapings = siteHeading.text();

                        alert(siteHeading.text());

                    }
                });

            }
        }
    }
</script>