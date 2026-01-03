import Joi from "joi";

export const createApplicationValidation = Joi.object({
    trainee_id: Joi.string().required(),
    internship_id: Joi.string().required(),
    resume_url: Joi.string().uri().optional(),
});

export const updateApplicationStatusValidation = Joi.object({
    status: Joi.string().valid("Pending", "Accepted", "Rejected").required(),
});