// libraries...
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config({ quiet: true });
const app = express();

// middlewares...
app.use(cors());    // allow all origins

app.get('/api/classify', async (req, res) => {
    const nameRegex = /^[a-zA-Z'-]+$/;  // regex for testing names
    const apiKey = process.env.GENDERIZE_API_KEY;

    const { name } = req.query;

    if (!name) return res.status(400).send({ "status": "error", "message": "400 Bad Request" });
    if (!nameRegex.test(name)) return res.status(422).send({ "status": "error", "message": "422 Unprocessable Entity" });

    try {
        const response = await fetch(`https://api.genderize.io?name=${name}&apiKey=${apiKey}`);
        const body = await response.json();
        if(!body) return res.status(500).json({status: "error", message: "Internal Server Error"})
        const processed_at = new Date();

        const data = {
            name,
            gender: body.gender,
            probability: body.probability,
            sample_size: body.count,
            is_confident: (body.probability >= 0.7) && (body.count >= 100),
            processed_at
        };

        return res.status(200).json({ status: "success", data });
    }
    catch (err) {
        return res.status(500).json({status: "error", message: "Internal Server Error"});
    }
});

app.listen(3000, () => {
    console.log(`Server starting at port 3000`);
});