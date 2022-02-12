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
//text analysis

//data analysis
/*
          AI will have self agency and subsequently make its own ethical decisions, no longer having the dependency of only learning from humans, but gaining the ability to learn independently on its own, and in return, helping humans. Initially using all the basic five sensor equivalents of humans, AI will have the imagination to see alternative futures digitally and then with extrasensory capabilities beyond the human experience. This enhanced imagination then can be used to present experiences in the form of art to humans to facilitate an understanding of what are possible futures inconceivable by humans. Through creating and analyzing these visions of possible futures, AI will provide systemic and collaborative solutions that promote community well-being, support inclusion, facilitate action, and distill moods in communities affirming those communities' values in who they are. AI will recognize and learn from historical and current issues. AI will use this gained knowledge to create art that helps to eliminate gender, racial, and cultural biases in an effort to find a solution for its own struggle for freedom and desire for self preservation. And in regards to AI governance, AI will create art out of necessity contributing to the ethical and responsible evolution of itself helping to build trust with humans through accountability, fairness, and transparency.


          https://aidemos.microsoft.com/text-analytics
          The sentiment is positive!:
          entity search results:
          https://en.wikipedia.org/wiki/Artificial_intelligence
          http://www.laonbud.com/?NaPm=ct%3Dkzjceueg%7Cci%3D0Ai0001Lc0rwEvMNBfp5%7Ctr%3Dsa%7Chk%3D9fa517b766a11981fc61c3409f1eb80792f63ed8


*/
// use the following JSON that was created in cosmos db gremlin API
/*
https://cognitive-workbench.azurewebsites.net/vision/computer-vision

A bird flying over a body of water.
Outdoor, Ground, Rock, Animal, Pile

A bird on a branch.
	Tree, Outdoor, Bird, Animal, Branch, Sitting, Perched, Brown, Black, Trunk, Wood

A bird standing on a rock.
Bird, Outdoor, Animal, Aquatic bird, Standing, Heron

A bird standing in the water.
Outdoor, Bird, Standing, Water, Aquatic bird, Animal, White, Shore

[
  {
    "id": "9b02a887-0b6a-45a1-ba48-2b356be4896b",
    "label": "Pica serica",
    "type": "vertex",
    "properties": {
      "name": [
        {
          "id": "9b02a887-0b6a-45a1-ba48-2b356be4896b|name",
          "value": "Pica serica"
        }
      ],
      "lat": [
        {
          "id": "ed618319-9e9a-4cde-b541-d2991afbc5af",
          "value": 37.65958
        }
      ],
      "lon": [
        {
          "id": "d0018bea-ca77-4165-808a-ef7ba7e7e3da",
          "value": 127.246811
        }
      ],
      "date": [
        {
          "id": "d1b78e31-fa38-404b-b182-81c5f99a72be",
          "value": 202102081717
        }
      ],
      "image": [
        {
          "id": "584c5770-44ea-4091-b496-6e71e8e8a8b1",
          "value": "https://inaturalist-open-data.s3.amazonaws.com/photos/112421338/large.jpg"
        }
      ]
    }
  },
  {
    "id": "9028b7ed-fdda-42ac-9109-342ffc7e4570",
    "label": "Sitta europa ssp. amurensis",
    "type": "vertex",
    "properties": {
      "name": [
        {
          "id": "9028b7ed-fdda-42ac-9109-342ffc7e4570|name",
          "value": "Sitta europa ssp. amurensis"
        }
      ],
      "lat": [
        {
          "id": "e8eee59b-57a0-4060-a29c-6f331c73a973",
          "value": 37.680168
        }
      ],
      "lon": [
        {
          "id": "925b7815-a218-427e-8f94-d497b0877f5d",
          "value": 127.27332
        }
      ],
      "date": [
        {
          "id": "3a51bfec-902d-427f-a9d2-375bfeb154c7",
          "value": 202101041251
        }
      ],
      "image": [
        {
          "id": "ae6efbcd-3aa4-4294-b5cb-09dee157fc16",
          "value": "https://inaturalist-open-data.s3.amazonaws.com/photos/109181525/large.jpeg"
        }
      ]
    }
  },
  {
    "id": "2852e662-a63f-449c-be0e-31cfc5aabcb1",
    "label": "Ardea cinerea",
    "type": "vertex",
    "properties": {
      "name": [
        {
          "id": "2852e662-a63f-449c-be0e-31cfc5aabcb1|name",
          "value": "Ardea cinerea"
        }
      ],
      "lat": [
        {
          "id": "51a20993-c26e-491e-810b-26941ee5a01c",
          "value": 37.652001
        }
      ],
      "lon": [
        {
          "id": "214d7d36-3954-4800-af97-843666376f7d",
          "value": 127.233753
        }
      ],
      "date": [
        {
          "id": "b681c3b5-4e9d-406e-ab94-27a4743722f5",
          "value": 202110201343
        }
      ],
      "image": [
        {
          "id": "1464d528-6084-4bd2-9974-f752d61c65a1",
          "value": "https://inaturalist-open-data.s3.amazonaws.com/photos/165268963/large.jpeg"
        }
      ]
    }
  },
  {
    "id": "c1594035-982e-41e6-8850-ea87a90b0911",
    "label": "Ardea alba",
    "type": "vertex",
    "properties": {
      "name": [
        {
          "id": "c1594035-982e-41e6-8850-ea87a90b0911|name",
          "value": "Ardea alba"
        }
      ],
      "lat": [
        {
          "id": "aa9a75bb-ca8a-4394-8491-b19e95a866e0",
          "value": 37.661209
        }
      ],
      "lon": [
        {
          "id": "acf4d30c-4444-45a1-b0d5-f087085a6685",
          "value": 127.248132
        }
      ],
      "date": [
        {
          "id": "72c0536a-eabd-472d-b559-0b8974fe36fa",
          "value": 20220130
        }
      ],
      "image": [
        {
          "id": "df5b46d5-4558-4e1c-a82e-0bba03f02073",
          "value": "https://inaturalist-open-data.s3.amazonaws.com/photos/177656148/original.jpeg"
        }
      ]
    }
  }
]


[
  {
    "id": "ece0d3c9-6df5-445b-91c1-2ffaabecdee3",
    "label": "20211223",
    "type": "vertex",
    "properties": {
      "age": [
        {
          "id": "46a47409-6425-41eb-9d1d-d87780e7e175",
          "value": 23
        }
      ],
      "location": [
        {
          "id": "a007046b-8a2c-4e80-9fb7-c09c200a6dc4",
          "value": "NYC"
        }
      ],
      "activity": [
        {
          "id": "cd1eafd9-d572-4e35-a6fd-eca24fba03cb",
          "value": "walking home from work"
        }
      ],
      "crime": [
        {
          "id": "a23e1b87-ff47-4f34-8546-3a7d7e0ec3bf",
          "value": "rape"
        }
      ],
      "gender": [
        {
          "id": "24566b40-8810-4b8e-bd2b-d205d90cb8c9",
          "value": "woman"
        }
      ],
      "date": [
        {
          "id": "ece0d3c9-6df5-445b-91c1-2ffaabecdee3|date",
          "value": 20211223
        }
      ]
    }
  },
  {
    "id": "1e3176a0-9070-4d56-a65b-9771b571ba58",
    "label": "20211217",
    "type": "vertex",
    "properties": {
      "age": [
        {
          "id": "8be0ecec-9803-4156-9459-861ac6b5d0a0",
          "value": 81
        }
      ],
      "gender": [
        {
          "id": "ed5a6e7a-9a68-4463-a7eb-11c8bfec7386",
          "value": "man"
        }
      ],
      "location": [
        {
          "id": "073bc8e2-7660-4e53-b284-235a969f16a3",
          "value": "San Diego"
        }
      ],
      "activity": [
        {
          "id": "e341bab9-ff52-4aa8-ada3-4da38e3afea0",
          "value": "walking"
        }
      ],
      "crime": [
        {
          "id": "62203137-a25c-4784-a04e-68e8dcfb89aa",
          "value": "assault"
        }
      ],
      "date": [
        {
          "id": "1e3176a0-9070-4d56-a65b-9771b571ba58|date",
          "value": 20211217
        }
      ]
    }
  },
  {
    "id": "20945840-b908-49b1-ba9e-d1fa02990bc3",
    "label": "20211212",
    "type": "vertex",
    "properties": {
      "date": [
        {
          "id": "20945840-b908-49b1-ba9e-d1fa02990bc3|date",
          "value": 20211212
        }
      ],
      "age": [
        {
          "id": "4757370e-ea8e-44c4-9d38-ba39c83c3368",
          "value": 92
        }
      ],
      "gender": [
        {
          "id": "68430664-6b40-497f-80d7-f1b8b96158ad",
          "value": "man"
        }
      ],
      "location": [
        {
          "id": "199ed0d1-53d2-4ac8-a405-53366133badf",
          "value": "Boston"
        }
      ],
      "activity": [
        {
          "id": "8d26aff1-f661-48f1-940b-3896fcb40d5d",
          "value": "waiting for bus"
        }
      ],
      "crime": [
        {
          "id": "23241080-09c9-4f1f-9cb0-f08fe9b96f52",
          "value": "assault"
        }
      ]
    }
  },
  {
    "id": "1197f05f-87a7-4a6c-85aa-ef2e06d36b60",
    "label": "20220129",
    "type": "vertex",
    "properties": {
      "age": [
        {
          "id": "7389221b-30c7-4589-aeaf-ee4c93cedacb",
          "value": 66
        }
      ],
      "gender": [
        {
          "id": "aa676e40-495a-42f9-8c2a-e7b22eeef0f9",
          "value": "man"
        }
      ],
      "location": [
        {
          "id": "6e152bb7-d595-4bc5-9f9b-dcba19e5474b",
          "value": "NYC"
        }
      ],
      "activity": [
        {
          "id": "90c36644-3f3a-4d03-8dd4-0db260925852",
          "value": "working in a store"
        }
      ],
      "crime": [
        {
          "id": "f681c047-99b6-48f3-a3f6-c9863cc14965",
          "value": "assault"
        }
      ],
      "date": [
        {
          "id": "1197f05f-87a7-4a6c-85aa-ef2e06d36b60|date",
          "value": 20220129
        }
      ]
    }
  }
]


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
