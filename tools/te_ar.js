// Merge Telugu dictionaries for arithmetic & reasoning (te/ar/*.js)
const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "te", "ar"); const out = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()) Object.assign(out, require(path.join(dir, f)));
module.exports = out;
