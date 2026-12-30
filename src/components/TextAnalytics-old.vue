<template>
    <div class="hello">
        <h1>{{ msg }}</h1>
        <div>documents = {{ documents }}</div>
        <div>data = {{ scrapings }}</div>
    </div>
</template>

<script>
    export default {
        name: 'TextAnalytics',
        scrapings: 'Test Azure Cognitive Services Text Analytics for Software Development Design.',
        documents: 'this is from TextAnalytics',
        methods: {
            response_handler: function(response) {
                let body = '';
                response.on('data', function (d) {
                    body += d;
                });
                response.on('end', function () {
                    let body_ = JSON.parse(body);
                    let body__ = JSON.stringify(body_, null, '  ');
                    //console.log(body__);
                    alert(body__);
                });
                response.on('error', function (e) {
                    //console.log('Error: ' + e.message);
                    alert('Error: ' + e.message);
                });
            },
            get_entities: function() {

                let https = require('https');
                const subscription_key = process.env.VUE_APP_AZURE_KEY;
                if (!subscription_key) {
                    alert('Azure subscription key is not configured. Please set VUE_APP_AZURE_KEY in your .env.local file');
                    return;
                }
                const endpoint = "https://artintelligence.cognitiveservices.azure.com/";
                let path = '/text/analytics/v2.1/entities';

                let documents = {
                    'documents': [
                        { 'id': '1', 'language': 'en', 'text': this.scrapings.substr(0, 5000) }
                    ]
                };

                let body = JSON.stringify(documents);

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
            mounted: function () {
                //console.log('mounted!');
            }
        },
        props: {
            msg: String,
            documents: String,
            scrapings: String
        }
    }
</script>