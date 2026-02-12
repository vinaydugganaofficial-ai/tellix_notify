const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  console.log("Webhook received:", JSON.stringify(req.body, null, 2));
  res.json({ received: true });
});

module.exports = router;
