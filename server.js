const express = require("express");
const cors = require("cors");
require("dotenv").config();

const bfhlRoutes = require("./routes/bfhlRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", bfhlRoutes);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    is_success: false,
    official_email: process.env.OFFICIAL_EMAIL,
    message: err.message || "Internal Server Error"
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
