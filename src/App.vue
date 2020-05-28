<template>
  <div id="app">
    <img alt="Vue logo" src="./assets/logo.png">
    <HelloWorld msg="Welcome to Your Vue.js App"/>
    <div>{{dataDisplay}}</div>
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'

const request = require('request');
const cheerio = require('cheerio');

export default {
  name: 'app',
  data: function () {
    return {
      dataDisplay: ''
    }
  },
  components: {
    HelloWorld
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
            this.dataDisplay = siteHeading.text();
        }
      }
    )}
  },
  computed: {
    url: function() {
      return "http://www." + this.randomString(3, 'abcdefghijklmnopqrstuvwxyz') + ".com";
    }
  },
  mounted: function () {
    //console.log("url="+this.url);
    this.getData();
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
