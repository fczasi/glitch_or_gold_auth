const crypto = require("node:crypto");

const { AUTH_MESSAGES } = require("./authMessages");
const { hashPassword } = require("./passwordService");
const { toPublicUser } = require("./publicUser");
const { validateRegistrationData } = require("./registrationValidator");

function registerUser(data, dependencies) {
  const {
    userRepository,
    idGenerator = crypto.randomUUID,
    passwordHasher = hashPassword,
  } = dependencies;

  const validationErrors = validateRegistrationData(data);

  if (validationErrors.length > 0) {
    return {
      success: false,
      message: AUTH_MESSAGES.VALIDATION_ERROR,
      errors: validationErrors,
    };
  }

  if (
    userRepository.existsByEmail(data.email) ||
    userRepository.existsByLogin(data.login)
  ) {
    return {
      success: false,
      message: AUTH_MESSAGES.USER_ALREADY_EXISTS,
      errors: ["Login lub adres e-mail jest już zajęty."],
    };
  }

  const user = userRepository.save({
    id: idGenerator(),
    login: data.login,
    email: data.email,
    passwordHash: passwordHasher(data.password),
    role: "USER",
  });

  return {
    success: true,
    message: AUTH_MESSAGES.REGISTRATION_SUCCESS,
    user: toPublicUser(user),
  };
}

module.exports = {
  registerUser,
};
