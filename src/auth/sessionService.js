const crypto = require("node:crypto");

function createSession(user, tokenGenerator = crypto.randomUUID) {
  return {
    token: tokenGenerator(),
    userId: user.id,
  };
}

module.exports = {
  createSession,
};
