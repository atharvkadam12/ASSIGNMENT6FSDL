const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

// ✅ FIXED MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/appointments")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.use("/api/bookings", bookingRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));