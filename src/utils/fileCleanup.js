const fs = require("fs");

exports.safeUnlink = function (filePath) {
  fs.unlink(filePath, (err) => {
    if (err && err.code !== "ENOENT") {
      console.warn("Failed to delete file:", filePath);
    }
  });
};
