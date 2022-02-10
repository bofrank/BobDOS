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
        <div>ArtIntelligence has generated the artwork title "{{ title }}"</div>
      </div>
    </div>
    <div>
      Titles Generated
      <ul>
      <li>
          <p>
              understand solution here:
              /course/100-days-of-code-web-development-bootcamp/learn/lecture/28193430?isDefaultPlaying=#overview
          </p>
          <p>
            https://github.com/Rob--W/cors-anywhere/issues/301
            The follwoing copied from the website:
            If possible, try to avoid the need for a proxy at all. CORS Anywhere works by combining proxy functionality with CORS. You may not need proxy functionality, if the web service that you are trying to access already supports CORS. This is the preferred solution because it is faster and more reliable. For development, you can also consider the use of browser extensions that automatically enables CORS for certain websites.
          </p>
          <p>
            If your use of CORS Anywhere is infrequent, then the exception from step 3 above will allow you to continue as before. The only difference is that you need to explicitly opt in before access is temporarily allowed. If you'd like to not have these restrictions, then you should self-host CORS Anywhere.
          </p>
          <p>
            For an example of self-hosting, see https://github.com/Rob--W/cors-anywhere#demo-server . There are also many questions and answers about hosting on the issue tracker here (https://github.com/Rob--W/cors-anywhere/issues). If you have questions, please search for existing issues first before opening a new issue.
          </p>
        </li>
        <li>403 on cgb.com, qjs.com, fjw.com, hde.com,nwl.com, xxm.com, gig.com, yrf.com, kmn.com, aof.com, arm.com, ooi.com, fkc.com, vty.com, xhb.com, jpi.com, afx.com, fbw.com,wfq.com</li>
        <li>1988 New York City</li>
        <li>Colleges in Providence, Rhode Island Now</li>
        <li>Redwood Mendocino County, California</li>
        <li>403 on fkj.com, uww.com, hcb.com, qjz.com, gfk.com, fyy.com, eqb.com, htv.com, kom.com, plf.com, wbn.com, llu.com, zor.com, ilt.com, pub.com, fsb.com, pgw.com, ttk.com, ltn.com, rek.com, uku.com, ine.com, wig.com, awg.com, lyt.com, vqa.com, kzm.com, ati.com, emq.com, rcr.com, jfx.com, net.com, jqv.com, ptg.com, pgx.com, srv.com, uek.com, mzk.com, era.com, oxu.com, ltq.com, ezw.com, nrx.com, ysh.com, mna.com, rmx.com, nxw.com, euw.com</li>
        <li>mzy.com, jkx.com, hhl.com, cfr.com, oqa.com, edx.com, irt.com, bfl.com, mkt.com, tzz.com, ajk.com fail</li>
        <li>See /corsdemo for more info because getting site data is failing. returns a 403 https://cors-anywhere.herokuapp.com/http://www.wdo.com</li>
        <li>Redwood Mendocino County, California</li>
        <li>George Cadle Price in Venezuela recently</li>
        <li>forty years Infrastructure</li>
        <li>Voorhees New Jersey April thru December</li>
        <li>Sedo</li>
        <li>Paul Tournier in  2021 Möre</li>
        <li>Ionizer  2020</li>
        <li>4733 Torrance Blvd</li>
        <li>Hospital annual</li>
        <li>Modeler</li>
        <li>DaD TapeDaD BEYONCE 1998</li>
        <li>Register  Thursday, January 21</li>
        <li>Benelux - Nederlands in United States THE WEEK</li>
        <li>Homeopen Germany</li>
        <li>Search in  1/12 - 1/18</li>
        <li>William Withering New York City December 15</li>
        <li>Tu proyecto Productos Spain</li>
        <li>Register  40 minutes ago</li>
        <li>Select Page in Uttar Pradesh now</li>
        <li>Tiger” Schulmann in Aš 35  years ago</li>
        <li>Immobilien Luxembourg </li>
        <li>James J Dempsey Cambridge, Massachusetts now</li>
        <li>Marketing Talkin Saturday Night</li>
        <li>David Williams-Ellis in 2020</li>
        <li>Job (biblical figure) in Church (building) 1981</li>
        <li>Selecteer in DIENSTEN 2019</li>
        <li>Thomas Say in United States last minute</li>
        <li>Oregon Last Minute</li>
        <li>Assistance  24/7</li>
        <li>2021 United States</li>
        <li>Marketing in Alert, Nunavut Winter</li>
        <li>Tariq H. Butt in  11/20 Toronto</li>
        <li>J. P. Morgan in Main Line railway, Queensland Now</li>
        <li>Kick-Start Industrie Wie der Neustart in Wahlen 2025</li>
        <li>Bill Pay Fraser Valley Trade and Exhibition Centre September 3</li>
        <li>Info in Netherlands Antilles 1999</li>
        <li>Continue Reading in United States 30-minute</li>
        <li>Headquarters Since 1969</li>
        <li>Kızkulesi Sokak Gaziosmanpaşa, Çankaya 2013</li>
      </ul>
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
          response.on('data', function (d) {
              body += d;
          });
          response.on('end', function () {
              let body_ = JSON.parse(body);
              callback(null,body_);
          });
          response.on('error', function (e) {
              alert('Error on getting data: ' + e.message);
          });
          let callback = (whatever,body) => {
            this.results = body.documents;
            this.constructTitle();
          };
      },
      constructTitle: function(){

          //TODO:

// use the following JSON that was created in cosmos db gremlin API
/*

[
  {
    "image": [
      "http://bofrank.com/RV/symbol-011.svg"
    ],
    "poem": [
      "Ants stream like red monks lining up to collect sweet from whatever heat rises and from everything tongue-pretty with nectar in winter’s slip into warming."
    ],
    "link": [
      "apple"
    ],
    "name": [
      "Weather Station on Top of a Mountain"
    ]
  },
  {
    "image": [
      "http://bofrank.com/RV/symbol-015.svg"
    ],
    "poem": [
      "Summits bare; glaciers melt back. We can no longer choose ice over fire, disrobe, fold our rags, kneel naked, and be assured."
    ],
    "link": [
      "apple"
    ],
    "name": [
      "Snow Thawing on Ground Moderate"
    ]
  },
  {
    "name": [
      "Rain Violent"
    ],
    "image": [
      "http://bofrank.com/RV/symbol-063.svg"
    ],
    "poem": [
      "They on the shore are not us. In the rain, they set their boats on fire. Wood ignites; the plastics smoke, black and acrid. To slake thirst, they open their mouths, faces up."
    ]
  },
  {
    "name": [
      "Rain Slight"
    ],
    "image": [
      "http://bofrank.com/RV/symbol-009.svg"
    ],
    "poem": [
      "First we take Manhattan, then Berlin, maybe Bangkok or Dubai. We infect you; we swarming, our genes a kaleidoscope twisting faster than your magnifying eye."
    ]
  }
]


*/




          //get data from bofrank.com
          //send svg to blender
          // *****

          //put key and endpoint in .env
          //use bing image search
          //get image (prioritize figures) from drawing
          //get vector file images.google.com
          // for example "3 March, Cambridgeshire svg"
          //process in blender with Python
          //post to cgtrader https://www.cgtrader.com/profile/upload/model
          //get stats https://www.cgtrader.com/profile/analytics
          //Runway ML
          //Azure RL
          //Azure AIoT
          //Azure Computer Vision
          //Azure Video Indexer
          //scheduler from azure cog services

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

          }

          if(tempArray.length>2){
            this.title = tempArray[0]+tempArray[1]+tempArray[2];
          } else if(tempArray.length == 2){
            this.title = tempArray[0]+tempArray[1];
          } else {
            this.title = tempArray[0];
          }

          //find svg
          // https://www.bing.com/images/search?sp=-1&pq=apple+svg&sc=1-9&cvid=830DC44F6EA84BB2A75BDCF35DD52150&tsc=ImageBasicHover&cw=1351&ch=581&q=apple+svg&qft=+filterui:photo-linedrawing&form=IRFLTR&first=1
          // https://www.bing.com/images/search?&q=apple+svg&qft=+filterui:photo-linedrawing
          //window.location = "https://www.bing.com/images/search?&q="+this.title+"+svg&qft=+filterui:photo-linedrawing";

          // https://www.google.com/search?q=apple%20svg&tbm=isch&tbs=itp:lineart&hl=en&sa=X&ved=0CAIQpwVqFwoTCLDG5qeOwO0CFQAAAAAdAAAAABAC&biw=1351&bih=619

          window.location = "https://www.google.com/search?q="+this.title+"%20svg&tbm=isch&tbs=itp:lineart";

          //https://www.google.com/search?as_st=y&tbm=isch&hl=en&as_q=&as_epq=star&as_oq=&as_eq=&cr=&as_sitesearch=&safe=images&tbs=itp:lineart,ift:svg

          //build Programmable Search Engine
          //https://developers.google.com/custom-search/v1/overview
          //https://programmablesearchengine.google.com/cse/search/advanced?cx=e2aee65249e87b8b5

          //bing search
          //portal.azure.com
          //https://docs.microsoft.com/en-us/bing/search-apis/bing-image-search/tutorial/bing-image-search-single-page-app

      }
    }
  }
</script>
