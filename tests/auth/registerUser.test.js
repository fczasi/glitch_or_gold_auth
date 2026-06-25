const test = require("node:test");
const assert = require("node:assert/strict");

const { registerUser, createUserRepository } = require("../../src/auth");

test("rejestracja tworzy konto użytkownika dla poprawnych danych", () => {
  const userRepository = createUserRepository();

  const result = registerUser(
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

  assert.deepEqual(result, {
    success: true,
    message: "Rejestracja zakończona poprawnie.",
    user: {
      id: "user-001",
      login: "neon_runner",
      email: "neon.runner@example.pl",
      role: "USER",
    },
  });

  const savedUser = userRepository.findByEmail("neon.runner@example.pl");

  assert.equal(userRepository.count(), 1);
  assert.notEqual(savedUser.passwordHash, "BezpieczneHaslo123");
  assert.equal(result.user.passwordHash, undefined);
});

test("rejestracja odrzuca zajęty adres e-mail", () => {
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

  const result = registerUser(
    {
      login: "night_city_fan",
      email: "neon.runner@example.pl",
      password: "DrugieHaslo123",
    },
    {
      userRepository,
      idGenerator: () => "user-002",
    }
  );

  assert.equal(result.success, false);
  assert.equal(
    result.message,
    "Użytkownik o podanym loginie lub adresie e-mail już istnieje."
  );
  assert.equal(userRepository.count(), 1);
});

test("rejestracja odrzuca niepoprawne dane formularza", () => {
  const userRepository = createUserRepository();

  const result = registerUser(
    {
      login: "ab",
      email: "bledny-email",
      password: "123",
    },
    {
      userRepository,
    }
  );

  assert.equal(result.success, false);
  assert.equal(result.message, "Dane formularza są niepoprawne.");
  assert.equal(result.errors.length, 3);
  assert.equal(userRepository.count(), 0);
});
