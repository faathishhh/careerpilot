import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        companyName: {
            type: String,
            required: true,
            trim: true
        },

        jobTitle: {
            type: String,
            required: true,
            trim: true
        },

        jobLocation: {
            type: String,
            trim: true
        },

        jobType: {
            type: String,
            enum: [
                "Full-time",
                "Part-time",
                "Internship",
                "Contract",
                "Remote"
            ],
            default: "Full-time"
        },

        jobUrl: {
            type: String,
            trim: true
        },

        salary: {
            type: String
        },

        status: {
            type: String,
            enum: [
                "Saved",
                "Applied",
                "Interview",
                "Offer",
                "Rejected",
                "Withdrawn"
            ],
            default: "Saved"
        },

        appliedDate: {
            type: Date
        },

        interviewDate: {
            type: Date
        },

        notes: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const JobApplication = mongoose.model(
    "JobApplication",
    jobApplicationSchema
);

export default JobApplication;