const express = require("express");
const cors = require("cors");

const photoRoutes = require("./routes/photoRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.get("/health", (req, res) => {
  res.json({ status: "Backend is running 🚀" });
});

app.use("/api/photos", photoRoutes);

module.exports = app;
