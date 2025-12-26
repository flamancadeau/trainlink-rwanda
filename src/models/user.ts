    import mongoose ,{Schema} from "mongoose";
    import { IUser } from "../types/types";

    

    const userSchema = new Schema<IUser>({

    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
        unique:true,

    },
    role:{
        type:String,
        required:true,
        enum:["Trainee" , "Company"]
    },
    phone_number:{
        type:Number,
        required:false,
    },
    address:{
        type:String,
        required:false,
    },
    },{
        timestamps:true,
    });

    const user= mongoose.model<IUser>('user',userSchema);

    export default user;