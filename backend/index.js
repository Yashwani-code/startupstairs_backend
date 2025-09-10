const express = require("express");
require("dotenv").config(); 

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');


const connectDB = require("./src/config/dbConnection");
const app = express();

app.use(helmet());
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));

const limiter = rateLimit({ windowMs: 15*60*1000, max: 100 });
app.use(limiter);

// mount auth routes
const authRoutes = require('./src/route/user.auth');
app.use('/api/auth', authRoutes);

connectDB();
app.get("/", (req, res) => {
  res.send("Database Started");
});

const PORT = process.env.PORT

app.listen(PORT, () => console.log(`Server started ${PORT}`));
