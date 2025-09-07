const crypto = require("crypto");
const PEPPER = "S3rv3r_$ecret_Pepper";

function customEncrypt(text, salt) {
  const xorKey = crypto.createHash("sha256").update(salt + PEPPER).digest("hex");
  let encrypted = "";
  for (let i = 0; i < text.length; i++) {
    encrypted += String.fromCharCode(text.charCodeAt(i) ^ xorKey.charCodeAt(i % xorKey.length));
  }
  return Buffer.from(encrypted).toString("base64url");
}

function customDecrypt(hash, salt) {
  const xorKey = crypto.createHash("sha256").update(salt + PEPPER).digest("hex");
  const data = Buffer.from(hash, "base64url").toString();
  let decrypted = "";
  for (let i = 0; i < data.length; i++) {
    decrypted += String.fromCharCode(data.charCodeAt(i) ^ xorKey.charCodeAt(i % xorKey.length));
  }
  return decrypted;
}

module.exports = { customEncrypt, customDecrypt };
