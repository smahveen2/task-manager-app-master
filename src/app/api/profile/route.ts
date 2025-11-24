import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // adjust if you use another DB connection
import bcrypt from "bcryptjs";

// GET - Fetch user profile
export async function GET(req: Request) {
  try {
    // Replace with logged-in user ID from auth
    const userId = 1;

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error("GET /api/profile error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// PUT - Update user profile
export async function PUT(req: Request) {
  try {
    const data = await req.json();
    const { name, email, password } = data;

    const userId = 1; // Replace with session user ID

    // Hash password if changed
    const hashedPassword = password ? await bcrypt.hash(password, 10) : undefined;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        name,
        email,
        ...(hashedPassword && { password: hashedPassword }),
      },
      select: { id: true, name: true, email: true },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error("PUT /api/profile error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
