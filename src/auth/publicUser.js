function toPublicUser(user) {
  return {
    id: user.id,
    login: user.login,
    email: user.email,
    role: user.role,
  };
}

module.exports = {
  toPublicUser,
};
