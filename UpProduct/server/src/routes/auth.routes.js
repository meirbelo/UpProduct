
import { Router } from 'express';
import { registerUser } from '../controllers/auth.controller.js';

const authRouter = Router();

/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Authentication]
 *     ...
 */
authRouter.post('/register', registerUser);

/**
 * @swagger
 * /api/v1/auth/test:
 *   get:
 *     summary: Test API connection
 *     tags: [Authentication]
 *     responses:
 *       200:
 *         description: API is working
 */
authRouter.get('/test', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Hello from Express!',
  });
});

export default authRouter;
