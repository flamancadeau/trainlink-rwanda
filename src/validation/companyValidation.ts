import Joi from "joi";

export const createCompanyValidation = Joi.object({
    company_id: Joi.string().required(),
    company_name: Joi.string().min(2).max(100).required(),
    company_description: Joi.string().optional(),
    industry_type: Joi.string().valid("Tech", "Finance", "Health", "Marketing", "Education", "Other").optional(),
    company_logo_url: Joi.string().uri().optional(),
    company_website_url: Joi.string().uri().optional(),
    company_location: Joi.string().optional(),
    contact_email: Joi.string().email().optional(),
    contact_phone: Joi.string().optional(),
});

export const updateCompanyValidation = Joi.object({
    company_name: Joi.string().min(2).max(100).optional(),
    company_description: Joi.string().optional(),
    industry_type: Joi.string().valid("Tech", "Finance", "Health", "Marketing", "Education", "Other").optional(),
    company_logo_url: Joi.string().uri().optional(),
    company_website_url: Joi.string().uri().optional(),
    company_location: Joi.string().optional(),
    contact_email: Joi.string().email().optional(),
    contact_phone: Joi.string().optional(),
});