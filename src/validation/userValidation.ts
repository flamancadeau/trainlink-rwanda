import Joi from "joi";

export const createUserValidation = Joi.object({
    username: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    role: Joi.string().valid("Trainee", "Company").required(),
    phone_number: Joi.number().optional(),
    address: Joi.string().optional(),
});

export const updateUserValidation = Joi.object({
    username: Joi.string().min(3).max(50).optional(),
    email: Joi.string().email().optional(),
    password: Joi.string().min(6).optional(),
    phone_number: Joi.number().optional(),
    address: Joi.string().optional(),
});

export const loginValidation = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
});