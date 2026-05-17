import connectDB from "@/lib/db";

import { sendOTPEmail } from "@/lib/mailer";
import OTPModel from "@/models/OtpSchema";
import UserModel from "@/models/UserSchema";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    await connectDB();

    // 1. Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 },
      );
    }

    // 2. Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // 3. Save OTP to DB (Purana wala delete karke naya save karo)
    await OTPModel.findOneAndUpdate(
      { email },
      { otp, createdAt: new Date() },
      { upsert: true, new: true },
    );

    // 4. Send Email
    await sendOTPEmail(email, otp);

    return NextResponse.json({ message: "OTP sent successfully" });
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}
