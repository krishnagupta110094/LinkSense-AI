import { Schema, models, model } from "mongoose";

interface IUser {
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  gender: string;
  phone: string;
  role: "PRO" | "USER" | "ADMIN";
  isOnboarded: boolean;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>({
  firstName: { type: String, required: true }, // FirstName toh mandatory hai hi
  lastName: { type: String },
  email: { type: String, required: true, unique: true },
  password: { type: String, select: false }, // required: true mat lagana yahan
  gender: { type: String },
  phone: { type: String },
  role: { type: String, default: "USER" },
  isOnboarded: { type: Boolean, default: false },
});

const UserModel = models.UserModel || model("UserModel", UserSchema);
export default UserModel;
