import mongoose from "mongoose"
import bcrypt from "bcrypt"
import { NextResponse } from "next/server.js"
import crypto from "crypto"
import sgMail from "@sendgrid/mail"
import User from "../../../models/user.js"
import db from "../../../config/db.js"




export async function POST(request) {
    try {
        await db()
        const body = await request.json()
        const email = body?.email?.trim?.()
        const password = body?.password
        const company = body?.company ?? ''
        const address = body?.address ?? ''

        if (!email) {
            return NextResponse.json({ success: false, message: "Email is required" }, { status: 400 })
        }
        if (!password || typeof password !== 'string') {
            return NextResponse.json({ success: false, message: "Password is required" }, { status: 400 })
        }
        if (password.length < 6) {
            return NextResponse.json({ success: false, message: "Password must be at least 6 characters" }, { status: 400 })
        }

        const API_KEY = process.env.SG_API_KEY
        if (API_KEY) sgMail.setApiKey(API_KEY)
        const hashedPass = await bcrypt.hash(password, 10)
        const token = crypto.randomBytes(32).toString('hex')

        const manufacturer_details = {
            company: company || '',
            address: address || ''
        }

        await User.create({ email, password: hashedPass, verification_token: token, manufacturer_details })

        if (API_KEY && process.env.FROM) {
            const verification_link = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/verify/${token}`
            const message = {
                to: email,
                from: process.env.FROM,
                subject: "Qcheck Account Verification!",
                text: `Verify your account here (paste link in browser): ${verification_link}`
            }
            sgMail.send(message).then(() => console.log("Email sent!")).catch((e) => console.log("SendGrid error:", e.message))
        }

        return NextResponse.json({ success: true, message: "Account created! You can log in now." })
    } catch (err) {
        if (err.code === 11000) {
            return NextResponse.json({ success: false, message: "Email already exists" }, { status: 400 })
        }
        if (err.message?.includes("bad auth") || err.message?.includes("authentication failed")) {
            return NextResponse.json({
                success: false,
                message: "Database connection failed. Check MONGO_URI in .env.local — use correct password, add ?authSource=admin, and whitelist your IP in Atlas."
            }, { status: 503 })
        }
        return NextResponse.json({ success: false, message: err.message || "Registration failed" }, { status: 500 })
    }
}

