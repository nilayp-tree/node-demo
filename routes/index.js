import express from 'express';

import userRoutes from '../module/users/routes.js';

const router = express.Router();

router.use('/users', userRoutes);

router.get('/', (req, res) => {
  res.send('Hello, API World!');
});

export default router;
