export interface IUser {
  user_id: number;
  username: string;
  email: string;
  password: string;
  role: "Trainee" | "Company";
  phone_number?: string;
  address?: string;
}


export interface ITrainee extends IUser {
  first_name: string;
  last_name: string;
  date_of_birth: string;
  gender: "Male" | "Female" | "Other";
  location: string;
  education_level: string;
  skills: string;
  resume_url?: string;
  interests: string;
}


export interface ICompany extends IUser {
  company_name: string;
  company_description: string;
  industry_type: string;
  company_logo_url: string;
  company_website_url: string;
  company_location: string;
  contact_email: string;
  contact_phone: string;
}


export interface IInternship {
  internship_id: number;
  company_id: number;
  title: string;
  description: string;
  location: string;
  start_date: string; 
  end_date: string;
  application_deadline: string;
  skills_required: string;
  company_website_url: string;
  internship_image_url?: string;
}


export interface IApplication {
  application_id: number;
  trainee_id: number;
  internship_id: number;
  status: "Pending" | "Accepted" | "Rejected";
  date_applied: string; 
  resume_url?: string;
    }


export interface IUserRegistrationRequest {
  username: string;
  email: string;
  password: string;
  role: "Trainee" | "Company";
  phone_number?: string;
  address?: string;
}


export interface IInternshipCreationRequest {
  company_id: number;
  title: string;
  description: string;
  location: string;
  start_date: string;
  end_date: string;
  application_deadline: string;
  skills_required: string;
  company_website_url: string;
  internship_image_url?: string;
}


export interface IApplicationRequest {
  trainee_id: number;
  internship_id: number;
  resume_url?: string;
}


export interface IValidationResult {
  error: string | null;
  value: any;
}
