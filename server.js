// libraries...
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');

const app = express();

// middlewares...
app.use(cors());    // allow all origins

app.get('/api/classify', async (req, res) => {
    const {name} = req.query;
    if(!name) res.status(400).send({"status": "error", "message": "400 Bad Request"});
    if(typeof name !== "string") res.status(422).send({"status": "error", "message": "422 Unprocessable Entity"});

    const response = await fetch(`https://api.genderize.io?name=${name}`);
    const body = await response.json();
    const processed_at = new Date();

    const data = {
        name,
        gender: body.gender,
        probability: body.probability, 
        sample_size: body.count,
        is_confident: (body.probability >= 0.7) && (body.sample_size >= 100),
        processed_at
    };
    
    res.status(200).json({status: "success", data});
});

app.listen(3000, ()=>{
    console.log(`Server starting at port 3000`);
});