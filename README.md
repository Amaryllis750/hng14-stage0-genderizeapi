# Genderize
## Description
This Node.js server features a single `GET` endpoint that retrieves and processes gender data for a specific name via the `genderize.io` API.

## Installation
`NOTE: Before performing any of the steps, ensure that you have git and node installed`

Clone the repo and install dependencies

```bash
git clone git@github.com:Amaryllis750/hng14-stage0-genderizeapi.git
cd hng14-stage0-genderizeapi
npm install
```

## Usage
Start the application with
`npm run start`

### Example Usage
1. with `curl`

```bash 
curl -X GET http://localhost:3000/api/classify?name=daniel
```


```json
{
    "status":"success",
    "data":{
        "name":"daniel",
        "gender":"male",
        "probability":0.99,
        "sample_size":2466344,
        "is_confident":false,
        "processed_at":"2026-04-11T02:43:57.531Z"
    }
}
```

2. with Thunderclient
[![ThunderClient Test](https://i.postimg.cc/G2xpn0Pk/Screenshot-from-2026-04-11-03-46-28.png)](https://postimg.cc/PpNH1RRx)

### Error Cases
1. Empty Name
```bash
curl -X GET http://localhost:3000/api/classify?name=
```

```json
{
    "status":"error",
    "message":"400 Bad Request"
}
```

2. Invalid Name
```bash 
curl -X GET http://localhost:3000/api/classify?name=daniel?
```

```json
{
    "status":"error",
    "message":"422 Unprocessable Entity"
}
```

## Stack
- Nodejs
- Express