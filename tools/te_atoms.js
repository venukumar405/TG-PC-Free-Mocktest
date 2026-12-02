// Telugu + corrections for statement topics, keyed "subject|id"
const SUBJ = {Polity:"polity", Economy:"economy", "General Science":"science", History:"history_geo", Geography:"history_geo", "Telangana Movement":"telangana"};
module.exports = (s, id) => { const f = SUBJ[s]; if (!f) return null; const m = require("./te/atoms/" + f + ".js"); return m[id] || null; };
