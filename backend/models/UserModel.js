const bcrypt = require("bcryptjs");

class UserModel {
  constructor() {
    this.users = [];
    this.nextId = 1;
  }

  async addUser(user) {
    const newUser = {
      id: this.nextId++,
      username: user.username,
      email: user.email,
      passwordHash: user.passwordHash,
    };
    this.users.push(newUser);
    console.log('Usuário adicionado:', newUser);
    return newUser;
  }

  findByUsername(username) {
    return this.users.find(user => user.username === username);
  }
}

module.exports = new UserModel();