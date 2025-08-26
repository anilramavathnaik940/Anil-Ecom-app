import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String, required:true},
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},

    // availableMoney: {type:Number, default:5000},

    // purchasedItems:[{
    //     type:mongoose.Types.ObjectId,
    //     ref:"Product",
    //     default:[]
    // }]
    
}, {timestamps: true}
);

export default mongoose.model("User", userSchema);

