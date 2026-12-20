// validators.js: the regular expressions used by more than one route file.
// Written once here, so a fix only has to be made in one place.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const PHONE_REGEX = /^(\+92|0)3\d{2}[- ]?\d{7}$/;

module.exports = { EMAIL_REGEX, PHONE_REGEX };