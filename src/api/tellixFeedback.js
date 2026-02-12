const axios = require("axios");
const { fetchToken } = require("./tellixAuth");
const { TELLIX_BASE } = require("../config/env");

const FEEDBACK_URL = `${TELLIX_BASE}/whatsapp/chat/feedback`;

async function sendFeedback(body) {
  const token = await fetchToken();
  const res = await axios.post(FEEDBACK_URL, body, {
    headers: {
      "Content-Type": "application/json",
      "authentication-token": token
    }
  });
  return res.data;
}

module.exports = { sendFeedback };
