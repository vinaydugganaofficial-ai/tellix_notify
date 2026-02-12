const express = require("express");
const router = express.Router();

const { sendFeedback } = require("../api/tellixFeedback");

router.post("/", async (req, res, next) => {
  try {
    const data = await sendFeedback(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
