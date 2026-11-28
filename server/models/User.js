import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        // Basic Information
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },

        password: {
            type: String,
            select: false,
        },

        // Google OAuth
        googleId: {
            type: String,
            sparse: true,
            unique: true,
        },

        authProvider: {
            type: String,
            enum: ["local", "google"],
            default: "local",
        },

        // Phone Verification - Twilio
        phone: {
            type: String,
            default: null,
        },

        isPhoneVerified: {
            type: Boolean,
            default: false,
        },

        // Email Verification - Resend
        isEmailVerified: {
            type: Boolean,
            default: false,
        },

        // Profile Information
        profilePicture: {
            type: String,
            default: "",
        },

        bio: {
            type: String,
            default: "",
        },

        skills: {
            type: [String],
            default: [],
        },

        // Stripe Subscription
        subscription: {
            plan: {
                type: String,
                enum: ["free", "pro", "premium"],
                default: "free",
            },

            status: {
                type: String,
                enum: ["inactive", "active", "cancelled"],
                default: "inactive",
            },

            stripeCustomerId: {
                type: String,
                default: null,
            },

            stripeSubscriptionId: {
                type: String,
                default: null,
            },
        },
    },
    {
        timestamps: true,
    }
);

const User = mongoose.model("User", userSchema);

export default User;