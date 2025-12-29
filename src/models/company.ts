import mongoose, { Schema } from "mongoose";
import { ICompany } from "../types/types";

const companySchema = new Schema<ICompany>({
    company_id: {
        type: String,
        required: true,
        unique: true,
        ref: 'user'
    },
    company_name: {
        type: String,
        required: true,
    },
    company_description: {
        type: String,
        required: false,
    },
    industry_type: {
        type: String,
        required: false,
        enum: ["Tech", "Finance", "Health", "Marketing", "Education", "Other"]
    },
    company_logo_url: {
        type: String,
        required: false,
    },
    company_website_url: {
        type: String,
        required: false,
    },
    company_location: {
        type: String,
        required: false,
    },
    contact_email: {
        type: String,
        required: false,
    },
    contact_phone: {
        type: String,
        required: false,
    }
}, {
    timestamps: true,
});

const Company = mongoose.model<ICompany>('company', companySchema);

export default Company;