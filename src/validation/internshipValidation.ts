import Joi from "joi";

export const createInternshipValidation = Joi.object({
    company_id: Joi.string().required(),
    title: Joi.string().min(5).max(200).required(),
    description: Joi.string().min(20).required(),
    location: Joi.string().required(),
    start_date: Joi.date().required(),
    end_date: Joi.date().greater(Joi.ref('start_date')).required(),
    application_deadline: Joi.date().less(Joi.ref('start_date')).required(),
    skills_required: Joi.array().items(Joi.string()).optional(),
    company_website_url: Joi.string().uri().optional(),
    internship_image_url: Joi.string().uri().optional(),
});

export const updateInternshipValidation = Joi.object({
    title: Joi.string().min(5).max(200).optional(),
    description: Joi.string().min(20).optional(),
    location: Joi.string().optional(),
    start_date: Joi.date().optional(),
    end_date: Joi.date().optional(),
    application_deadline: Joi.date().optional(),
    skills_required: Joi.array().items(Joi.string()).optional(),
    company_website_url: Joi.string().uri().optional(),
    internship_image_url: Joi.string().uri().optional(),
});