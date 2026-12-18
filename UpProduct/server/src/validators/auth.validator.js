import { body } from "express-validator";

export const registerValidator = [
    body('name')
    .trim()
    .notEmpty()
    .withMessage('Le Nom est requis'),

    body('email')
    .trim()
    .notEmpty()
    .withMessage("L'E-mail  est requis")
    .isEmail()
    .withMessage("L'adresse email est invalide")
    .normalizeEmail(),

    body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis.')
    .isLength({ min: 8 })
    .withMessage('Le mot de passe doit contenir au moins 8 caractères'),

    body('role')
        .notEmpty()
        .withMessage('Le rôle est obligatoire')
        .isIn(['TESTER', 'BRAND'])
        .withMessage('Le rôle doit être TESTER ou BRAND'),

    body('brandName')
        .if(body('role').equals('BRAND'))
        .trim()
        .notEmpty()
        .withMessage('Le nom de la marque est obligatoire'),

]

export const loginValidator = [
    
    body('email')
    .trim()
    .notEmpty()
    .withMessage("L'E-mail  est requis")
    .isEmail()
    .withMessage("L'adresse email est invalide")
    .normalizeEmail(),

    body('password')
    .notEmpty()
    .withMessage('Le mot de passe est requis.')
]