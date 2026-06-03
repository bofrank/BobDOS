# BobDOS: ArtIntelligence

## Frameworks used
Vue

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

## Components

### [ScrapeSite.vue](https://github.com/bofrank/ArtIntelligence/blob/master/src/components/ScrapeSite.vue)
Main component for scraping website data. Allows users to find random sites and analyze their content using Azure Cognitive Services Text Analytics.

**Features:**
- Random domain generation
- Site data scraping via backend API
- Text analysis integration
- Error handling and loading states 

**Note:** Requires a backend API endpoint at `/api/scrape?domain=<domain>` to function properly.
