import mongoose, { Schema } from "mongoose";
import { IUser } from "../types/types";
import { v4 as uuidv4 } from 'uuid';

const userSchema = new Schema<IUser>({
    user_id: {
        type: String,
        required: true,
        unique: true,
        default: () => uuidv4()
    },
    username: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        required: true,
        enum: ["Trainee", "Company"]
    },
    phone_number: {
        type: Number,
        required: false,
    },
    address: {
        type: String,
        required: false,
    },
}, {
    timestamps: true,
});

const User = mongoose.model<IUser>('user', userSchema);

export default User;