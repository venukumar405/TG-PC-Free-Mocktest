// collects all Telugu data files into one object for GEN.setTE
const fs = require("fs"), path = require("path");
module.exports = () => { const c = require("./te/te_common.js"); const tables = {};
  for (const f of fs.readdirSync(path.join(__dirname, "te")).sort()) if (/^te_.*\.js$/.test(f) && f !== "te_common.js" && !f.startsWith("te_atoms") && !f.startsWith("te_static")) Object.assign(tables, require("./te/" + f));
  return {S:c.S, ST:c.ST, common:c.common, tables}; };
