const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const { fetchToken } = require("./tellixAuth");
const { TELLIX_BASE } = require("../config/env");

const UPLOAD_URL = `${TELLIX_BASE}/e/drive/upload`;

async function uploadFile(localPath, fileName) {
  const token = await fetchToken();

  const form = new FormData();
  form.append("file", fs.createReadStream(localPath), fileName);

  const headers = Object.assign({}, form.getHeaders(), {
    "authentication-token": token
  });

  const res = await axios.post(UPLOAD_URL, form, {
    headers,
    maxContentLength: Infinity,
    maxBodyLength: Infinity
  });

  return res.data;
}

module.exports = { uploadFile };
