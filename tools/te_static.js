// Merge Telugu for hand-written questions: {index in static_q.json: {q, o|null, x}}
const fs = require("fs"), path = require("path"), dir = path.join(__dirname, "te", "static"); const out = {};
for (const f of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()) Object.assign(out, require(path.join(dir, f)));
module.exports = out;
