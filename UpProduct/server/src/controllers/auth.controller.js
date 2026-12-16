
import { registerUserService,loginUserService } from "../services/auth.service.js";

export const registerUserController = async (req,res) => {
    try {
        const user = await registerUserService(req.body);
        return res.status(201).json({
            success: true,
            message: 'Utilisateur créé avec succès',
            data: user,
        });
    }
    catch(error){
        console.error('Registration error:', error);

        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            success: false,
            message: statusCode >= 500
                ? "Une erreur est survenue lors de l'inscription."
                : error.message,
        });
    }
};

export const loginUserController = async (req,res) => {

    try {        
        const user = await loginUserService(req.body)
        return res.status(200).json({
            success: true,
            message: 'Connexion reussi',
            data: user,
        });
    }
    catch(error){
        console.error('Registration error:', error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message || "mot de passe ou email incorrect",
        });
    }
}