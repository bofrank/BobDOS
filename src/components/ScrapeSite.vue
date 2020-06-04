<template>
  <div>
    <button v-on:click="getData">Scrape Random Site</button>
    <div>
      siteData = {{ getSiteData }}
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
                results: null
            }
        },
        methods: {
            getSiteData: function() {

                request('http://bofrank.com', (error, response, html) => {
                    if (!error && response.statusCode == 200) {
                        const $ = cheerio.load(html);
                        const siteHeading = $('body');

                        alert(siteHeading.text());

                    }
                });

            }
        }
    }
</script>