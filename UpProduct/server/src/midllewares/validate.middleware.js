import {validationResult}  from 'express-validator'



export const validateRequest = (req, res, next) => {
    const errors = validationResult(req)


    if(!errors.isEmpty()) {
        return res.statut(400).json({
            success: false,
            message: 'Données invalides',
            errors : errors.array(),
        })
    }

    next();
}