<template>
  <div>
    <button v-on:click="getSiteData">Scrape Random Site</button>
    <div>
      scrapings = {{ scrapings }}
    </div>
  </div>
</template>

<script>
    const request = require('request');
    const cheerio = require('cheerio');
    export default {
        name: 'ScrapeSite',
        data() {
            return {
                document: '',
                scrapings: null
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