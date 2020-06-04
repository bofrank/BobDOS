<template>
  <div id="app">
    <div>
        <scrape-site></scrape-site>
    </div>
    <div>
        <text-analytics></text-analytics>
    </div>
    <div>dataDisplay = {{dataDisplay}}</div>
    <img alt="Vue logo" src="./assets/logo.png">
    <HelloWorld msg="Welcome to Your Vue.js App"/>
  </div>
</template>

<script>
  import HelloWorld from './components/HelloWorld.vue'
  import ScrapeSite from './components/ScrapeSite.vue'
  import TextAnalytics from './components/TextAnalytics.vue'

const request = require('request');
const cheerio = require('cheerio');

export default {
  name: 'app',
  data: function () {
    return {
      dataDisplay: 'this is initialized',
      endpoint: 'https://artintelligence.cognitiveservices.azure.com/',
      path: '/text/analytics/v2.1/entities',
      subscription_key: '28dd4057bf51403aa028d42d5cfbf19b'
    }
  },
  components: {
    HelloWorld,
    ScrapeSite,
    TextAnalytics
  },
  methods: {
    randomString: function(length, chars) {
        var result = '';
        for (var i = length; i > 0; --i) result += chars[Math.floor(Math.random() * chars.length)];
        return result;
    },
    getData: function(){
      request('https://cors-anywhere.herokuapp.com/http://bofrank.com', (error, response, html) => {
        if (!error && response.statusCode == 200) {
            const $ = cheerio.load(html);
            const siteHeading = $('body');
            //console.log(siteHeading.text());
            //this.dataDisplay = siteHeading.text();
            let dataText = siteHeading.text();
            this.textAnalytics(dataText);
            //this.dataDisplay = "hello";
        }
      }
    )},
    textAnalytics: function(dataText){
      //console.log("dataText="+dataText);
      /*
        function displayData(dataToDisplay){
          console.log("this is displayed data = "+dataToDisplay);
        }
      */
      /*
      let https = require('https');

      const subscription_key = "28dd4057bf51403aa028d42d5cfbf19b";
      const endpoint = "https://artintelligence.cognitiveservices.azure.com/";

      let path = '/text/analytics/v2.1/entities';

      let response_handler = function (response) {
          let body = '';
          
          response.on('data', function (d) {
              body += d;
          });
          response.on('end', function () {
              let body_ = JSON.parse(body);
              let body__ = JSON.stringify(body_, null, '  ');
              console.log(body__);
              //this.dataDisplay = "hello world";
              //this.displayData(body__);
              //return body__;
              //return "hello";
          });
          response.on('error', function (e) {
              console.log('Error: ' + e.message);
              this.dataDisplay = 'Error: ' + e.message;
          });
      };*/
/*
      let get_entities = function (documents) {
          let body = JSON.stringify(documents);

          let request_params = {
              method: 'POST',
              hostname: (new URL(endpoint)).hostname,
              path: path,
              headers: {
                  'Ocp-Apim-Subscription-Key': subscription_key,
              }
          };

          let req = https.request(request_params, response_handler);
          req.write(body);
          req.end();
      }
*/
      //let scrapings = "Bolinas Frank Design is now and the future."
      let scrapings = dataText;

      let documents = {
          'documents': [
              { 'id': '1', 'language': 'en', 'text': scrapings.substr(0, 5000) }
          ]
      };

      this.get_entities(documents);
    },
    get_entities: function(documents){
      let https = require('https');

      let body = JSON.stringify(documents);

      let request_params = {
          method: 'POST',
          hostname: (new URL(this.endpoint)).hostname,
          path: this.path,
          headers: {
              'Ocp-Apim-Subscription-Key': this.subscription_key,
          }
      };

      let req = https.request(request_params, this.response_handler);
      req.write(body);
      //let body_ = JSON.parse(body);
      //let body__ = JSON.stringify(body_, null, '  ');
      this.dataDisplay = req.end();
      //console.log("req.end()"+req.end());
      alert("req.end()"+req.end());
      //req.end();
      //console.log("test="+test);
    },
    response_handler: function(response){
      let body = '';
      //let dataDisplay = 'from response_handler';
      response.on('data', function (d) {
          body += d;
      });
      response.on('end', function () {
          let body_ = JSON.parse(body);
          let body__ = JSON.stringify(body_, null, '  ');
          //console.log("from the response "+body__);
          //dataDisplay = "hello world = "+body__;
          //this.displayData(body__);
          return body__;
          //return "hello";
      });
      response.on('error', function (e) {
          //console.log('Error: ' + e.message);
          this.dataDisplay = 'Error: ' + e.message;
      });
      //this.dataDisplay = dataDisplay;
    }
  },
  computed: {
    url: function() {
      return "http://www." + this.randomString(3, 'abcdefghijklmnopqrstuvwxyz') + ".com";
    }
  },
  mounted: function () {
    //console.log("url="+this.url);
    //this.getData();
  }
}
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
