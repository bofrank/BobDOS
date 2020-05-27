const request = require('request');
const cheerio = require('cheerio');

request('http://bofrank.com', (error, response, html) => {
    if (!error && response.statusCode == 200) {
        const $ = cheerio.load(html);
        const siteHeading = $('.content p');

        console.log(siteHeading.html());



    }
});