import express from 'express';


const app = express();

app.post('perplexity_ask', async (req, res) => {
    // get user input from request body
    const query = req.body.query;

});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});