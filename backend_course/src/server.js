import express from "express";

// Import Routes

import movieRoutes from './routes/movieRoutes.js'

const app = express();

const PORT = 5001;

// API Routes

app.use('/movies', movieRoutes);


app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`);
})