import connectDB from "@/database/db";
import { NextResponse, connection } from "next/server"; // added connection and await so it runs not just during the build.

/**
 * Example GET API route
 * @returns {message: string}
 */
export async function GET() {
  await connection();
  await connectDB();
  return NextResponse.json({ message: "Hello from the API!" });
}
