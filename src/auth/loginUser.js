const { AUTH_MESSAGES } = require("./authMessages");
const { verifyPassword } = require("./passwordService");
const { toPublicUser } = require("./publicUser");
const { createSession } = require("./sessionService");
const { validateLoginData } = require("./loginValidator");

function loginUser(data, dependencies) {
  const {
    userRepository,
    passwordVerifier = verifyPassword,
    sessionFactory = createSession,
  } = dependencies;

  const validationErrors = validateLoginData(data);

  if (validationErrors.length > 0) {
    return {
      success: false,
      message: AUTH_MESSAGES.VALIDATION_ERROR,
      errors: validationErrors,
    };
  }

  const user = userRepository.findByEmail(data.email);

  if (!user || !passwordVerifier(data.password, user.passwordHash)) {
    return {
      success: false,
      message: AUTH_MESSAGES.WRONG_CREDENTIALS,
      errors: ["Nie znaleziono użytkownika albo hasło jest niepoprawne."],
    };
  }

  return {
    success: true,
    message: AUTH_MESSAGES.LOGIN_SUCCESS,
    user: toPublicUser(user),
    session: sessionFactory(user),
  };
}

module.exports = {
  loginUser,
};
