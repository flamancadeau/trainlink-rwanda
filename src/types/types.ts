import { Document } from "mongoose";

export interface IUser extends Document {
    user_id?: string;
    username: string;
    email: string;
    password: string;
    role: "Trainee" | "Company";
    phone_number?: number;
    address?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface ITrainee extends Document {
    trainee_id: string;
    first_name: string;
    last_name: string;
    date_of_birth?: Date;
    gender?: "Male" | "Female" | "Other" | "Prefer not to say";
    location?: string;
    education_level?: "High School" | "Bachelor" | "Master" | "PhD" | "Other";
    skills?: string[];
    resume_url?: string;
    interests?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}

export interface ICompany extends Document {
    company_id: string;
    company_name: string;
    company_description?: string;
    industry_type?: "Tech" | "Finance" | "Health" | "Marketing" | "Education" | "Other";
    company_logo_url?: string;
    company_website_url?: string;
    company_location?: string;
    contact_email?: string;
    contact_phone?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IInternship extends Document {
    internship_id: string;
    company_id: string;
    title: string;
    description: string;
    location: string;
    start_date: Date;
    end_date: Date;
    application_deadline: Date;
    skills_required?: string[];
    company_website_url?: string;
    internship_image_url?: string;
    createdAt?: Date;
    updatedAt?: Date;
}

export interface IApplication extends Document {
    application_id: string;
    trainee_id: string;
    internship_id: string;
    status: "Pending" | "Accepted" | "Rejected";
    date_applied: Date;
    resume_url?: string;
    createdAt?: Date;
    updatedAt?: Date;
}