import { Schema, models, model } from "mongoose";

interface IOtp {
  email: string;
  otp: string;
  createdAt: Date;
}

const OTPSchema = new Schema<IOtp>({
  email: { type: String, required: true },
  otp: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 300 }, // 5 mins mein auto-delete
});

const OTPModel = models.OTPModel || model("OTPModel", OTPSchema);
export default OTPModel;
