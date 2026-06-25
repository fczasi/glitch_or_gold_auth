function validateRegistrationData(data) {
  const errors = [];

  if (!data.login || data.login.trim().length < 3) {
    errors.push("Login musi mieć co najmniej 3 znaki.");
  }

  if (!data.email || !data.email.includes("@")) {
    errors.push("Adres e-mail ma niepoprawny format.");
  }

  if (!data.password || data.password.length < 8) {
    errors.push("Hasło musi mieć co najmniej 8 znaków.");
  }

  return errors;
}

module.exports = {
  validateRegistrationData,
};
