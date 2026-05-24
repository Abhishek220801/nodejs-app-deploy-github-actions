import express from 'express'

const app = express();
const PORT = process.env.PORT ?? 8080;

app.get('/', (req, res) => {
    return res.json({message: "Hello from Express App"});
})

app.listen(PORT, () => 
    console.log('App is up and running on Port:', PORT)
);