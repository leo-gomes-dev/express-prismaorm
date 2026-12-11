import { userService } from './userService.js';

export const authService = {
  async authenticate(email, password) {
    // 1. Busca o usuário no banco de dados
    const user = await userService.findByEmail(email);

    // 2. Aplica a regra de negócio (valida existência e senha)
    if (!user || user.password !== password) {
      throw new Error('E-mail ou senha inválidos.');
    }

    // 3. Retorna apenas os dados públicos do usuário
    return {
      id: user.id,
      email: user.email,
    };
  },
};
