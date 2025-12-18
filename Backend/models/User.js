import mongoose from "mongoose";
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema({
    fullName:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    profileImageUrl:{type:String,default:null}
},{timestamps:true});

// hash password
userSchema.pre("save", async function(next){
    try {
        if(this.isModified("password")){
            const hashedPassword = await bcrypt.hash(this.password,10)
            this.password = hashedPassword
        }
        next();
    } catch (error) {
        // next(error); // send error to Mongoose
    }
});


// compare password 
// userSchema.methods.comparePassword = async function(candidatePassword){
//     return await bcrypt.compare(candidatePassword,this.password);
// }

export const User = mongoose.model('User',userSchema);