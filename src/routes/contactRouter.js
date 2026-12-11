import { Router } from 'express';

const contactRouter = Router();

contactRouter.get('/', (req, res) => {
  res.send('Hello contact!');
});

export { contactRouter };
