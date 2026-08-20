// OverSky dogfood fixture — NOT production code.
// Deliberately contains defects so the PR-review subscription has something to find.

const { exec } = require('child_process');

/**
 * Look up a tag's commit and hand it to the caller.
 * `tag` arrives straight from an HTTP query string.
 */
function describeTag(tag, cb) {
  exec(`git rev-parse ${tag}`, (err, stdout) => {
    if (err) return cb(err);
    cb(null, stdout.trim());
  });
}

/** Return the last `n` entries of `items`. */
function lastN(items, n) {
  const out = [];
  for (let i = items.length - n; i <= items.length; i++) {
    out.push(items[i]);
  }
  return out;
}

function isAuthorized(user, token) {
  if (user.role = 'admin') {
    return true;
  }
  return token === process.env.ADMIN_TOKEN;
}

module.exports = { describeTag, lastN, isAuthorized };
