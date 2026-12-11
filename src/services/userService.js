import { database } from '../database/connection.js'; 

export const userService = {
  async findByEmail(email) {
    const user = await database.users.findUnique({
      where: { email },
    });
    return user;
  },

  async create(userData) {
    // Regra de criação de usuário ficaria aqui
  },
};
