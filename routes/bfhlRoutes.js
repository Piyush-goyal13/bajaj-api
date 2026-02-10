const express = require("express");
const router = express.Router();

const bfhlController = require("../controllers/bfhlController");

router.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: process.env.OFFICIAL_EMAIL
  });
});

router.post("/bfhl", bfhlController.handleBFHL);

module.exports = router;
