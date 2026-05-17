import connectDB from "@/lib/db";
import UserModel from "@/models/UserSchema";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const {
      firstName,
      lastName,
      gender,
      role = "USER",
      phone,
      email,
      password,
    } = await req.json();

    // 1. Database Connection
    await connectDB();

    // 2. Check if all mandatory fields are present
    if (
      !firstName ||
      !lastName ||
      !email ||
      !password ||
      !phone ||
      !gender ||
      !role
    ) {
      return NextResponse.json(
        { error: "Missing mandatory fields." },
        { status: 400 },
      );
    }

    // 3. Check if User already exists (Double check)
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists." },
        { status: 400 },
      );
    }

    // 4. Hash the Password (Very Important for Security)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 5. Create New User in MongoDB
    const newUser = await UserModel.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      gender,
      role,
      phone,
      isOnboarded: true,
    });

    return NextResponse.json(
      {
        newUser: {
          _id: newUser._id,
          email: newUser.email,
          firstName: newUser.firstName,
          lastName: newUser.lastName,
          gender: newUser.gender,
          role: newUser.role,
          phone: newUser.phone,
          isOnboarded: newUser.isOnboarded,
          createdAt: newUser.createdAt,
          updatedAt: newUser.updatedAt,
          __v: newUser.__v,
        },
        message: "Registration successful! Welcome to LinkSense AI.",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error. Please try again later." },
      { status: 500 },
    );
  }
}
