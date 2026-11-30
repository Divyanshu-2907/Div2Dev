# Video 01 – Google Search Results as JSON with SerpApi (Ruby + JavaScript)

Video: https://youtu.be/atPrF4A5EOc
Blog: https://dev.to/divyanshu_kumar_0704/serpapi-tutorial-in-hindi-google-search-results-ko-json-mein-kaise-laayein-ruby-javascript-1np2

## Setup

1. Get a free API key at https://serpapi.com
2. Copy `.env.example` to `.env` and add your key:

```bash
cp .env.example .env
```

```
SERPAPI_KEY=your_key_here
```

## Run (JavaScript, Node 20.6+)

```bash
npm install
node --env-file=.env search.mjs
```

## Run (Ruby)

```bash
gem install serpapi dotenv
ruby search.rb
```

## Run (curl)

```bash
source .env
curl "https://serpapi.com/search.json?engine=google&q=best+laptop+under+50000&gl=in&hl=en&api_key=$SERPAPI_KEY"
```

This is an independent tutorial, not official SerpApi content.
