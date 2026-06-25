const test = require("node:test");
const assert = require("node:assert/strict");

const { registerUser, loginUser, createUserRepository } = require("../../src/auth");

test("logowanie zwraca dane użytkownika i token sesji dla poprawnych danych", () => {
  const userRepository = createUserRepository();

  registerUser(
    {
      login: "neon_runner",
      email: "neon.runner@example.pl",
      password: "BezpieczneHaslo123",
    },
    {
      userRepository,
      idGenerator: () => "user-001",
    }
  );

  const result = loginUser(
    {
      email: "neon.runner@example.pl",
      password: "BezpieczneHaslo123",
    },
    {
      userRepository,
      sessionFactory: (user) => ({
        token: "session-token-001",
        userId: user.id,
      }),
    }
  );

  assert.deepEqual(result, {
    success: true,
    message: "Logowanie zakończone poprawnie.",
    user: {
      id: "user-001",
      login: "neon_runner",
      email: "neon.runner@example.pl",
      role: "USER",
    },
    session: {
      token: "session-token-001",
      userId: "user-001",
    },
  });
});

test("logowanie odrzuca błędne hasło", () => {
  const userRepository = createUserRepository();

  registerUser(
    {
      login: "neon_runner",
      email: "neon.runner@example.pl",
      password: "BezpieczneHaslo123",
    },
    {
      userRepository,
      idGenerator: () => "user-001",
    }
  );

  const result = loginUser(
    {
      email: "neon.runner@example.pl",
      password: "ZleHaslo123",
    },
    {
      userRepository,
    }
  );

  assert.equal(result.success, false);
  assert.equal(result.message, "Niepoprawny adres e-mail lub hasło.");
});
