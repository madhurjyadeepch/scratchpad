import express from "express";

const app = express();

const PORT = 5001;

app.get('/hello', (req, res) => {
    res.json({message: "Hello, world!"});
});


app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
})