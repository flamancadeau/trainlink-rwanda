import mongoose, { Schema } from "mongoose";
import { ITrainee } from "../types/types";

const traineeSchema = new Schema<ITrainee>({
    trainee_id: {
        type: String,
        required: true,
        unique: true,
        ref: 'user'
    },
    first_name: {
        type: String,
        required: true,
    },
    last_name: {
        type: String,
        required: true,
    },
    date_of_birth: {
        type: Date,
        required: false,
    },
    gender: {
        type: String,
        required: false,
        enum: ["Male", "Female", "Other", "Prefer not to say"]
    },
    location: {
        type: String,
        required: false,
    },
    education_level: {
        type: String,
        required: false,
        enum: ["High School", "Bachelor", "Master", "PhD", "Other"]
    },
    skills: {
        type: [String],
        required: false,
        default: []
    },
    resume_url: {
        type: String,
        required: false,
    },
    interests: {
        type: [String],
        required: false,
        default: []
    }
}, {
    timestamps: true,
});

const Trainee = mongoose.model<ITrainee>('trainee', traineeSchema);

export default Trainee;