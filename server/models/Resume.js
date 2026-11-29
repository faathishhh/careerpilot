import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    professionalSummary: {
        type: String,
        default: ""
    },
    personalInfo: {
        fullName: { type: String, default: "" },
        email: { type: String, default: "" },
        phone: { type: String, default: "" },
        location: { type: String, default: "" },
        linkedin: { type: String, default: "" },
        github: { type: String, default: "" },
        portfolio: { type: String, default: "" }
    },
    education: [
        {
            degree: { type: String, default: "" },
            institution: { type: String, default: "" },
            fieldOfStudy: { type: String, default: "" },
            startYear: { type: String, default: "" },
            endYear: { type: String, default: "" },
            grade: { type: String, default: "" }
        }
    ],
    experience: [
        {
            jobTitle: { type: String, default: "" },
            company: { type: String, default: "" },
            location: { type: String, default: "" },
            startDate: { type: String, default: "" },
            endDate: { type: String, default: "" },
            description: { type: String, default: "" }
        }
    ],
    skills: {
        type: [String],
        default: []
    },
    projects: [
        {
            projectName: { type: String, default: "" },
            description: { type: String, default: "" },
            technologies: { type: [String], default: [] },
            projectLink: { type: String, default: "" }
        }
    ],
}, {
    timestamps: true
});



const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;