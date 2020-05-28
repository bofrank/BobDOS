<script>
//import HelloWorld from './components/HelloWorld.vue'
/*
const request = require('request');
const cheerio = require('cheerio');

request('http://bofrank.com', (error, response, html) => {
    if (!error && response.statusCode == 200) {
        const $ = cheerio.load(html);
        const siteHeading = $('body');

        console.log(siteHeading.text());

    }
});
*/

new Vue({
    data() {
        return {
            name: 'John'
        }
    }
})
export default {
  name: 'HelloWorld',
  props: {
    msg: String
  }
}
</script>