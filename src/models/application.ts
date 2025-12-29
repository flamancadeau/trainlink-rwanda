import mongoose, { Schema } from "mongoose";
import { IApplication } from "../types/types";
import { v4 as uuidv4 } from 'uuid';

const applicationSchema = new Schema<IApplication>({
    application_id: {
        type: String,
        required: true,
        unique: true,
        default: () => uuidv4()
    },
    trainee_id: {
        type: String,
        required: true,
        ref: 'trainee'
    },
    internship_id: {
        type: String,
        required: true,
        ref: 'internship'
    },
    status: {
        type: String,
        required: true,
        enum: ["Pending", "Accepted", "Rejected"],
        default: "Pending"
    },
    date_applied: {
        type: Date,
        required: true,
        default: Date.now
    },
    resume_url: {
        type: String,
        required: false,
    }
}, {
    timestamps: true,
});


applicationSchema.index({ trainee_id: 1, internship_id: 1 }, { unique: true });

const Application = mongoose.model<IApplication>('application', applicationSchema);

export default Application;