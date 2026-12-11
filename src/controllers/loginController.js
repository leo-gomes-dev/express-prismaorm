import { authService } from './../services/authService.js';

export const loginController = {
  async handle(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res
          .status(400)
          .json({ error: 'E-mail e senha são obrigatórios.' });
      }

      const user = await authService.authenticate(email, password);

      return res.json({ user });
    } catch (error) {
      return res.status(401).json({ error: error.message });
    }
  },
};
