import User from "../../../models/user.js"
import db from "../../../config/db.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import { NextResponse } from "next/server.js"

export async function POST(request) {
    try {
        await db()
        const body = await request.json()
        const email = body?.email?.trim?.()
        const password = body?.password

        if (!email || !password) {
            return NextResponse.json({ success: false, message: "Email and password are required" }, { status: 400 })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return NextResponse.json({ success: false, message: "Invalid credentials" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return NextResponse.json({ success: false, message: "Invalid credentials" })
        }

        if (!process.env.JWT_SECRET) {
            return NextResponse.json({ success: false, message: "Server configuration error" }, { status: 500 })
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" })
        return NextResponse.json({ success: true, message: "User Logged In", token })
    } catch (err) {
        console.error("Login error:", err)
        if (err.message?.includes("bad auth") || err.message?.includes("authentication failed")) {
            return NextResponse.json({
                success: false,
                message: "Database connection failed. Check MONGO_URI in .env.local — use correct password, add ?authSource=admin, and whitelist your IP in Atlas."
            }, { status: 503 })
        }
        return NextResponse.json({ success: false, message: err.message || "Login failed" }, { status: 500 })
    }
}

