import Joi from "joi";

export const createTraineeValidation = Joi.object({
    trainee_id: Joi.string().required(),
    first_name: Joi.string().min(2).max(50).required(),
    last_name: Joi.string().min(2).max(50).required(),
    date_of_birth: Joi.date().optional(),
    gender: Joi.string().valid("Male", "Female", "Other", "Prefer not to say").optional(),
    location: Joi.string().optional(),
    education_level: Joi.string().valid("High School", "Bachelor", "Master", "PhD", "Other").optional(),
    skills: Joi.array().items(Joi.string()).optional(),
    resume_url: Joi.string().uri().optional(),
    interests: Joi.array().items(Joi.string()).optional(),
});

export const updateTraineeValidation = Joi.object({
    first_name: Joi.string().min(2).max(50).optional(),
    last_name: Joi.string().min(2).max(50).optional(),
    date_of_birth: Joi.date().optional(),
    gender: Joi.string().valid("Male", "Female", "Other", "Prefer not to say").optional(),
    location: Joi.string().optional(),
    education_level: Joi.string().valid("High School", "Bachelor", "Master", "PhD", "Other").optional(),
    skills: Joi.array().items(Joi.string()).optional(),
    resume_url: Joi.string().uri().optional(),
    interests: Joi.array().items(Joi.string()).optional(),
});