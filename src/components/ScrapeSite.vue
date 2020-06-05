<template>
  <div>
    <button v-on:click="getSiteData">Scrape Random Site</button>
    <div>
      scrapings = {{ this.scrapings }}
    </div>
    <div>
        <text-analytics :initialCounter="initialCounter" :siteData="this.scrapings"></text-analytics>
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
                scrapings: '<div>Test Azure Cognitive Services Text Analytics for Software Development and other stuff</div>',
                initialCounter: 'this is also from the parent'
            }
        },
        methods: {
            /*
            getSiteData: function() {

                request('https://cors-anywhere.herokuapp.com/http://bofrank.com', (error, response, html) => {
                    if (!error && response.statusCode == 200) {
                        const $ = cheerio.load(html);
                        const siteHeading = $('body');
                        this.scrapings = siteHeading.text().substr(0, 5000);

                        alert(siteHeading.text());

                    }
                });

            }
            */
            getSiteData: function() {
/*
                request('https://cors-anywhere.herokuapp.com/http://bofrank.com', (error, response, html) => {
                    if (!error && response.statusCode == 200) {
                        const $ = cheerio.load(html);
                        callback(error, function () {
                            const siteHeading = $('body');
                            this.scrapings = siteHeading.text().substr(0, 5000);
                            alert(siteHeading.text());
                        });
                    }
                });
*/

                request({
                    method: 'GET',
                    url: 'https://cors-anywhere.herokuapp.com/http://bofrank.com'
                }, (err, res, body) => {

                    if (err) return console.error(err);

                    let $ = cheerio.load(body);

                    let title = $('body');

                    console.log(title.text());

                    this.scrapings = title.text().substr(0, 5000);
                });


                //function getFull(id, callback) {
                    /*
                    request.get(`https://cors-anywhere.herokuapp.com/http://bofrank.com`, function(
                        error,
                        response,
                        data
                    ) {
                        const $ = cheerio.load(data);
                        let siteHeading = $('body');
                        alert("siteHeading = " + siteHeading);
                        //let siteHeading = '';
                        let callback = (null,body) => {
                            alert("body = " + body);
                            //this.scrapings = siteHeading.text().substr(0, 5000);
                        };
                        callback(error, function () {
                            //let siteHeading = $('body');
                            this.scrapings = siteHeading.text().substr(0, 5000);
                            //alert(siteHeading.text());
                        });
                        
                    });*/
                //}

/*
                let recipeUrl = `https://cors-anywhere.herokuapp.com/http://bofrank.com`;

                fetch(recipeUrl)
                .then(response => {
                    return response.json();
                })
                .then(function () {
                    const $ = cheerio.load(response);
                    const siteHeading = $('body');
                    this.scrapings = siteHeading.text().substr(0, 5000);
                    //alert(siteHeading.text());
                })
                .catch(function () {
                    alert("fetch failed");
                });
*/
            }

        }
    }
</script>