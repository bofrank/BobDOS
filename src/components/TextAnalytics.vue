<template>
  <div>
    <div>
      initialCounter = {{ initialCounter }}
    </div>
    <button v-on:click="count++">You clicked me {{ count }} times.</button>
    <br />
    <button v-on:click="getData">Get Data</button>
    <div>
      Data = {{ document }}
    </div>
    <div>
      Results = {{ results }}
      <br />
      <br />
      <div v-if="results">
        <div v-for="entity in results[0].entities" :key="entity">

            type = {{ entity.type }} -------------------- name={{ entity.name }}

        </div>
        <div>title = {{ title }}</div>
      </div>
    </div>
  </div>
</template>

<script>

  const count = 0;
  export default {
    name: 'TextAnalytics',
    props: ['initialCounter','siteData'],
    data() {
      return {
        heroes: [],
        count: count,
        document: '',
        results: null,
        counter: this.initialCounter,
        scrapings: this.siteData,
        title: ''
      }
    },
    methods: {
      getData: function() {
        let https = require('https');
        const subscription_key = "28dd4057bf51403aa028d42d5cfbf19b";
        const endpoint = "https://artintelligence.cognitiveservices.azure.com/";
        let path = '/text/analytics/v2.1/entities';
        this.count = 100;
        //let scrapings = '<div>Test Azure Cognitive Services Text Analytics for Software Development and other stuff</div>';

        this.document = {
            'documents': [
                { 'id': '1', 'language': 'en', 'text': this.siteData }
            ]
        };

        let body = JSON.stringify(this.document);

        let request_params = {
            method: 'POST',
            hostname: (new URL(endpoint)).hostname,
            path: path,
            headers: {
                'Ocp-Apim-Subscription-Key': subscription_key,
            }
        };

        let req = https.request(request_params, this.response_handler);
        req.write(body);
        req.end();

      },
      response_handler: function(response) {
          let body = '';
          //let results = this.results;
          response.on('data', function (d) {
              body += d;
          });
          response.on('end', function () {
              let body_ = JSON.parse(body);
              //let body__ = JSON.stringify(body_, null, null);
              //alert(body_);
              callback(null,body_);
          });
          response.on('error', function (e) {
              alert('Error on getting data: ' + e.message);
          });
          let callback = (whatever,body) => {
            //alert("callback = " + body);
            this.results = body.documents;
            this.constructTitle();
          };
      },
      constructTitle: function(){
          //let tempStr = 'hello there';
          //console.log('tempStr='+tempStr);

          //TODO:
          //put key and endpoint in .env
          //exclude previous sites
          //push into array or rank with this order:
          //find all persons
          //find all locations
          //find all times
          //find all others
          //find all orgs
          //then contruct title
          //use bing image search


          let tempArray = [];
          let personIdentified = false;
          let locationIdentified = false;
          let dateTimeIdentified = false;

          for(let i = 0;i<((this.results[0].entities.length));i++){

            if((this.results[0].entities[i].type === 'Person') && (!personIdentified)){
              personIdentified = true;
              if(tempArray.length > 0){
                tempArray.unshift(this.results[0].entities[i].name + ' in ');
              } else {
                tempArray.unshift(this.results[0].entities[i].name+' ');
              }
            } else if((this.results[0].entities[i].type === 'Location') && (!locationIdentified)){
              locationIdentified = true;
              if(tempArray.length > 0){
                tempArray.splice(1, 0, this.results[0].entities[i].name);
              } else {
                tempArray.unshift(this.results[0].entities[i].name);
              }
            } else if((this.results[0].entities[i].type === 'DateTime') && (!dateTimeIdentified)){
              dateTimeIdentified = true;
              tempArray.push(' '+this.results[0].entities[i].name+' ');
            } else if ((tempArray.length == 0)&&(this.results[0].entities.length == 1)){
                tempArray.push(this.results[0].entities[i].name);
            } 
/*
            if((this.results[0].entities[i].type === 'Person')&&(tempTitle.length == 0)){
              tempArray.splice(0, 0, this.results[0].entities[i].name);
            } else if(this.results[0].entities[i].type === 'Location'){
              if(tempArray.length > 0){
                tempArray.splice(1, 0, ' in '+this.results[0].entities[i].name);
                break; 
              } else {
                tempArray.splice(0, 0, this.results[0].entities[i].name);
              }
            } else if(this.results[0].entities[i].type === 'DateTime'){
              tempArray.splice(0, 0, this.results[0].entities[i].name)+' in ';
              break;
            } else if(this.results[0].entities[i].type === 'Other'){
              tempArray.push(this.results[0].entities[i].name);
              break;
            } else if ((tempArray.length == 0)&&(this.results[0].entities.length == 1)){
                tempArray.push(this.results[0].entities[i].name);
            } 
*/

          }

          if(tempArray.length>2){
            this.title = tempArray[0]+tempArray[1]+tempArray[2];
          } else if(tempArray.length == 2){
            this.title = tempArray[0]+tempArray[1];
          } else {
            this.title = tempArray[0];
          }

          //TODO:
          //get image (prioritize figures) from drawing
          //get vector file images.google.com
          //process in blender 
          //post to cgtrader https://www.cgtrader.com/profile/upload/model
          //get stats https://www.cgtrader.com/profile/analytics
          //ML
          //scheduler from azure cog services


      }
    }
  }
</script>