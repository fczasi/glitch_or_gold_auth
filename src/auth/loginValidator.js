function validateLoginData(data) {
  const errors = [];

  if (!data.email || !data.email.includes("@")) {
    errors.push("Adres e-mail ma niepoprawny format.");
  }

  if (!data.password) {
    errors.push("Hasło jest wymagane.");
  }

  return errors;
}

module.exports = {
  validateLoginData,
};
