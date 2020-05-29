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
    });
    response.on('error', function (e) {
        console.log('Error: ' + e.message);
    });
};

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

let scrapings = "Bolinas Frank Design is now and the future."

let documents = {
    'documents': [
        { 'id': '1', 'language': 'en', 'text': scrapings.substr(0, 5000) }
    ]
};

get_entities(documents);