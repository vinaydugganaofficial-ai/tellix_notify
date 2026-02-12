const axios = require("axios");
const {
  TELLIX_BASE,
  TELLIX_EMAIL,
  TELLIX_PASSWORD,
  TOKEN_TTL
} = require("../config/env");

const LOGIN_URL = `${TELLIX_BASE}/account/enterprise/login`;

let cache = { token: null, expires: 0 };

async function fetchToken(force = false) {
  const now = Date.now();

  if (!force && cache.token && cache.expires > now) return cache.token;

  const body = new URLSearchParams();
  body.append("email", TELLIX_EMAIL);
  body.append("password", TELLIX_PASSWORD);

  const res = await axios.post(LOGIN_URL, body.toString(), {
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  });

  const token = res.data?.response?.token;
  if (!token) {
    // make debugging easier by surfacing response body
    throw new Error(`Failed to obtain Tellix token. Response: ${JSON.stringify(res.data)}`);
  }

  cache = {
    token,
    // subtract small buffer to avoid race when TTL exact
    expires: now + TOKEN_TTL * 1000 - 5000
  };

  return token;
}

function clearToken() {
  cache = { token: null, expires: 0 };
}

module.exports = { fetchToken, clearToken };
