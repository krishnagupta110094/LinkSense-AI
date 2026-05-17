import connectDB from "@/lib/db";
import OTPModel from "@/models/OtpSchema";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, otp } = await req.json();
    await connectDB();

    const otpRecord = await OTPModel.findOne({ email, otp });

    if (!otpRecord) {
      return NextResponse.json(
        { error: "Invalid or expired OTP" },
        { status: 400 },
      );
    }

    // OTP sahi hai, ab record delete kar do (Optional, TTL handle kar hi lega)
    await OTPModel.deleteOne({ _id: otpRecord._id });

    return NextResponse.json({ success: true, message: "OTP Verified" });
  } catch (error) {
    return NextResponse.json({ error: error }, { status: 500 });
  }
}
