const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
// const authRoutes=require("./routes/authRoutes")
const authRoutes=require('./routes/authRoutes')
const app = express();
app.use(cors());
app.use(express.json());
const studentRoutes=require('./routes/studentRoutes')
const predictRoute = require("./routes/predictRoutes");
const activityRoutes = require('./routes/activity');

const PORT = process.env.PORT || 5000;
const MONGO_URI = "mongodb://localhost:27017/SPP";


mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

  app.use("/api/auth",authRoutes)
// app.use("/api/auth",authRoutes)
app.use("/api/students", studentRoutes);
app.use("/api/model", require("./routes/predictRoutes"));
// // app.use("/api/students", require("./routes/studentRoutes"));
// app.use("/api/teacher", require("./routes/teacherRoutes"));
app.use("/api/predict", predictRoute);
app.use('/api/activities', activityRoutes);

app.get("/", (req, res) => res.send("API is running..."));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
