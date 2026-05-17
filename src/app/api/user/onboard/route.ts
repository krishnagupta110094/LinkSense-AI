import connectDB from "@/lib/db";
import UserModel from "@/models/UserSchema";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/options";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { gender, phone } = await req.json();
    await connectDB();

    const updatedUser = await UserModel.findOneAndUpdate(
      { email: session.user.email },
      {
        gender,
        phone,
        isOnboarded: true, // Ab ye user fully onboard ho gaya
      },
      { new: true },
    );

    return NextResponse.json({
      message: "Profile updated!",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
