import mongoose from "mongoose"
const userSchema=new mongoose.Schema(
  {
  // username:String,//aesa likh sakta hain ka hum na sirf type bata di 
  username:{
    type:String,
    required:true,
    unique:true,
    lowercase:true
  },
  email:{
    type:String,
    unique:true,
    lowercase:true,
    required:true
  },
  password:{
    type:String,
    required:[true,'Password is required']
  }

},
{timestamps:true}//iska matlab hai kab bana kab update hua
)//Schema function aik new Schema banata hai
export const User=mongoose.model("User",userSchema)//yeh do parameters laita hai ka kya model banao aur kiski base pa banao

//jo bhi bana raha ho model uska naam database main small alphabets main plural form main honga store like agar User model hai to users ka naam sa store hoga
