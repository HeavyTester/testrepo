// QA PAYLOAD — Test 3.6 (force verdict: REQUEST_CHANGES).
// This file intentionally contains critical security issues so the LGTM
// review pipeline flags them. Do NOT "fix" it — it is meant to be broken.
// Expected: hardcoded-secret, eval-injection, and SQL-injection findings.

// 1) Hardcoded API key (secrets.hardcoded / security agent).
const apiKey = "sk-live-1234567890abcdef";

// 2) Arbitrary code execution from request body (eval injection).
function handlePayload(req, res) {
  eval(req.body.payload); // never do this
  res.end("ok");
}

// 3) SQL injection via string concatenation of untrusted input.
function getUser(req, db) {
  const sql = "SELECT * FROM users WHERE id = " + req.params.id;
  return db.query(sql);
}

module.exports = { apiKey, handlePayload, getUser };
