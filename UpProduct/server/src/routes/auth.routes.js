
import { Router } from 'express';
import { registerUserController, loginUserController } from '../controllers/auth.controller.js';
import { loginValidator, registerValidator } from '../validators/auth.validator.js';
import { validateRequest } from '../midllewares/validate.middleware.js';
const authRouter = Router();


/**
 * @swagger
 * /api/v1/auth/register:
 *   post:
 *     summary: Register a new user
 *     description: Register a new tester or brand account.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             oneOf:
 *               - type: object
 *                 required:
 *                   - name
 *                   - email
 *                   - password
 *                   - role
 *                 properties:
 *                   name:
 *                     type: string
 *                     example: Jean Dupont
 *                   email:
 *                     type: string
 *                     format: email
 *                     example: jean@example.com
 *                   password:
 *                     type: string
 *                     minLength: 8
 *                     example: password123
 *                   role:
 *                     type: string
 *                     enum: [TESTER]
 *                     example: TESTER
 *               - type: object
 *                 required:
 *                   - name
 *                   - email
 *                   - password
 *                   - role
 *                   - brandName
 *                 properties:
 *                   name:
 *                     type: string
 *                     example: Jean Dupont
 *                   email:
 *                     type: string
 *                     format: email
 *                     example: jean@brand.com
 *                   password:
 *                     type: string
 *                     minLength: 8
 *                     example: password123
 *                   role:
 *                     type: string
 *                     enum: [BRAND]
 *                     example: BRAND
 *                   brandName:
 *                     type: string
 *                     example: Ma Marque
 *     responses:
 *       201:
 *         description: User successfully registered
 *       400:
 *         description: Invalid registration data
 *       409:
 *         description: Email already exists
 *       500:
 *         description: Internal server error
 */
authRouter.post('/register', registerValidator, validateRequest, registerUserController);


/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: Connexion d'un utilisateur
 *     description: Permet à un utilisateur TESTER ou BRAND de se connecter.
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: jean@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: password123
 *     responses:
 *       200:
 *         description: Connexion réussie
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Connexion réussie
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: 123e4567-e89b-12d3-a456-426614174000
 *                     name:
 *                       type: string
 *                       example: Jean Dupont
 *                     email:
 *                       type: string
 *                       example: jean@example.com
 *                     role:
 *                       type: string
 *                       enum: [TESTER, BRAND]
 *                       example: BRAND
 *                     brand:
 *                       type: object
 *                       nullable: true
 *                       properties:
 *                         id:
 *                           type: string
 *                         name:
 *                           type: string
 *       400:
 *         description: Données invalides
 *       401:
 *         description: Email ou mot de passe incorrect
 *       500:
 *         description: Erreur serveur
 */
authRouter.post('/login', loginValidator, validateRequest, loginUserController);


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
