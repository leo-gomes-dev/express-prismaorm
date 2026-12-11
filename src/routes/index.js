import { Router } from 'express';
import { loginRouter } from './loginRouter.js';
import { contactRouter } from './contactRouter.js';

const routes = Router();

// rota principal "/"
routes.get('/', (req, res) => {
  res.json({ message: 'Api is running' });
});

// rota de login
routes.use('/login', loginRouter);

// rota de contact
routes.use('/contact', contactRouter);

export { routes };
