const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/travel_diary', { useNewUrlParser: true, useUnifiedTopology: true });

const userRoutes = require('./routes/users');
const travelRoutes = require('./routes/travels');

app.use('/api/users', userRoutes);
app.use('/api/travels', travelRoutes);

app.listen(5000, () => console.log("Server started on port 5000"));