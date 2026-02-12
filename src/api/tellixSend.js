const axios = require("axios");
const { fetchToken, clearToken } = require("./tellixAuth");
const { TELLIX_BASE } = require("../config/env");

const SEND_URL = `${TELLIX_BASE}/chatbird/api/message/send`;

async function sendMessage(payload) {
  let token = await fetchToken();

  try {
    const res = await axios.post(SEND_URL, payload, {
      headers: {
        "Content-Type": "application/json",
        "authentication-token": token
      }
    });
    return res.data;

  } catch (err) {
    // If token expired / invalid, refresh once
    if (err.response?.status === 401) {
      clearToken();
      token = await fetchToken(true);

      const res = await axios.post(SEND_URL, payload, {
        headers: {
          "Content-Type": "application/json",
          "authentication-token": token
        }
      });

      return res.data;
    }

    // Log Tellix response body (very helpful for codes like 101 Journey not found)
    console.error("Tellix sendMessage error:", {
      status: err.response?.status,
      data: err.response?.data,
      message: err.message
    });

    throw err;
  }
}

module.exports = { sendMessage };
