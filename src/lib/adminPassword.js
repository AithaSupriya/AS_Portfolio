const MIN_PASSWORD_LENGTH = 12;
const MAX_PASSWORD_LENGTH = 200;

function adminPasswordMatches(password, configured) {
  if (typeof configured !== "string" || configured.length < MIN_PASSWORD_LENGTH) return false;
  if (typeof password !== "string") return false;
  if (password.length < 1 || password.length > MAX_PASSWORD_LENGTH) return false;
  return password === configured;
}

module.exports = { adminPasswordMatches };
