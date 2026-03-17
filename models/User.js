import { Schema, model } from "mongoose";
import bcrypt from 'bcrypt'
 
const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/.+@.+\..+/, "Must match an email address!"],
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
  },
});

userSchema.pre("save", async function() {
    if (this.isNew || this.isModified("password")) {
        const saltRounds = 10;
        this.password = await bcrypt.hash(this.password, saltRounds);
    }
});

// Compare the incoming password with the hashed password
userSchema.methods.isCorrectPassword = async function (password) {
    //take the plain text, hash it, then compare it with the saved hased password
  return bcrypt.compare(password, this.password);
};
 
const User = model("User", userSchema);
 
export default User;