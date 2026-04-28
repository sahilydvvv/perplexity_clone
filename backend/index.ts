import express from 'express';
import { tavily } from "@tavily/core";
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());

app.get('/perplexity_ask', async (req, res) => {
    // get user input from request body
    const query = req.body.query;

    // call tavily API to get response: web search
    const tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
    const webSearchResponse = await tvly.search("", {
    searchDepth: "advanced"
    });
    const webSearchResult = webSearchResponse.results;
    console.log(webSearchResult);


    

});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});