// import mongoose from "mongoose";

// const signupSchemma = new mongoose.Schema({
//     name : {type:String,required:true},
//     email : {type:String,required:true},
//     password : {type:String,required:true},
//  })

//  const signupModel = mongoose.model('signup',signupSchemma)

//  export default signupModel


import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// Define the signup schema
const signupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

// Hash password before saving
// signupSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) {
//     return next();
//   }
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

const signupModel = mongoose.model("signup", signupSchema);

export default signupModel;
