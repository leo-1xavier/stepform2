require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');

const formRoutes = require("./routes/formRoutes");

const app = express(); //creating the Express application (the server instance)

app.use(express.json());
app.use(cors()); //allows cross-origin requests (useful when frontend runs on different port).
app.use('/uploads', express.static('uploads')); // serve images

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

//app.use('/auth', authRoutes);
app.use('/users', userRoutes);
console.log("userRoutes is:", typeof userRoutes);

//app.use("/api/form", formRoutes);


app.get('/', (req, res) => res.send('Server running'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
