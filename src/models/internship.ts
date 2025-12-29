import mongoose, { Schema } from "mongoose";
import { IInternship } from "../types/types";
import { v4 as uuidv4 } from 'uuid';

const internshipSchema = new Schema<IInternship>({
    internship_id: {
        type: String,
        required: true,
        unique: true,
        default: () => uuidv4()
    },
    company_id: {
        type: String,
        required: true,
        ref: 'company'
    },
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    start_date: {
        type: Date,
        required: true,
    },
    end_date: {
        type: Date,
        required: true,
    },
    application_deadline: {
        type: Date,
        required: true,
    },
    skills_required: {
        type: [String],
        required: false,
        default: []
    },
    company_website_url: {
        type: String,
        required: false,
    },
    internship_image_url: {
        type: String,
        required: false,
    }
}, {
    timestamps: true,
});

const Internship = mongoose.model<IInternship>('internship', internshipSchema);

export default Internship;