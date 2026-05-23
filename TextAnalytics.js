/**
 * Azure Text Analytics API Integration
 * Extracts named entities from text using Azure Cognitive Services
 */

// Load environment variables
require('dotenv').config();

const https = require('https');
const { URL } = require('url');

// Configuration from environment variables
const subscription_key = process.env.AZURE_API_KEY;
const endpoint = process.env.AZURE_ENDPOINT;
const path = '/text/analytics/v2.1/entities';

// Validate required environment variables
if (!subscription_key || !endpoint) {
    throw new Error('Missing required environment variables: AZURE_API_KEY and AZURE_ENDPOINT');
}

/**
 * Makes an HTTPS request to Azure Text Analytics API
 * @param {Object} documents - Documents object with 'documents' array containing text to analyze
 * @returns {Promise<Object>} Parsed API response
 */
function get_entities(documents) {
    return new Promise((resolve, reject) => {
        // Validate input
        if (!documents || !documents.documents || documents.documents.length === 0) {
            reject(new Error('Invalid documents format. Expected object with "documents" array.'));
            return;
        }

        const body = JSON.stringify(documents);

        const request_params = {
            method: 'POST',
            hostname: new URL(endpoint).hostname,
            path: path,
            headers: {
                'Ocp-Apim-Subscription-Key': subscription_key,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(body),
            }
        };

        const req = https.request(request_params, (response) => {
            let responseBody = '';

            response.on('data', (chunk) => {
                responseBody += chunk;
            });

            response.on('end', () => {
                try {
                    const parsed = JSON.parse(responseBody);
                    
                    // Check for API errors in response
                    if (response.statusCode >= 400) {
                        reject(new Error(`API Error (${response.statusCode}): ${JSON.stringify(parsed)}`));
                    } else {
                        resolve(parsed);
                    }
                } catch (parseError) {
                    reject(new Error(`Failed to parse response: ${parseError.message}`));
                }
            });
        });

        req.on('error', (error) => {
            reject(new Error(`Request failed: ${error.message}`));
        });

        req.write(body);
        req.end();
    });
}

/**
 * Main execution
 */
async function main() {
    const scrapings = "Bolinas Frank Design is now and the future.";

    const documents = {
        documents: [
            {
                id: '1',
                language: 'en',
                text: scrapings.slice(0, 5000) // Use slice instead of deprecated substr
            }
        ]
    };

    try {
        console.log('Fetching entities from Azure Text Analytics...');
        const result = await get_entities(documents);
        console.log('Results:');
        console.log(JSON.stringify(result, null, 2));
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

// Run if executed directly
if (require.main === module) {
    main();
}

// Export for use as a module
module.exports = { get_entities };
