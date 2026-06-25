function createUserRepository(initialUsers = []) {
  const usersById = new Map();
  const usersByEmail = new Map();
  const usersByLogin = new Map();

  function save(user) {
    usersById.set(user.id, user);
    usersByEmail.set(user.email, user);
    usersByLogin.set(user.login, user);
    return user;
  }

  for (const user of initialUsers) {
    save(user);
  }

  return {
    save,
    findById(id) {
      return usersById.get(id) || null;
    },
    findByEmail(email) {
      return usersByEmail.get(email) || null;
    },
    findByLogin(login) {
      return usersByLogin.get(login) || null;
    },
    existsByEmail(email) {
      return usersByEmail.has(email);
    },
    existsByLogin(login) {
      return usersByLogin.has(login);
    },
    count() {
      return usersById.size;
    },
  };
}

module.exports = {
  createUserRepository,
};
