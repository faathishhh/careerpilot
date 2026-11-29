import Resume from "../models/Resume.js";


export const createResume = async (req, res) => {
    try {
        const {
            professionalSummary,
            personalInfo,
            education,
            experience,
            skills,
            projects,
        } = req.body

        const resume = await Resume.create({
            user: req.userId,
            professionalSummary,
            personalInfo,
            education,
            experience,
            skills,
            projects,

        })
        res.status(201).json({
            success: true,
            message: "Resume added successfully!",
            resume
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};


export const getResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({
            user: req.userId
        })
        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        return res.status(200).json({
            success: true,
            resume
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
}

export const updateResume = async (req, res) => {
    try {
        const resume = await Resume.findOneAndUpdate({ user: req.userId },
            req.body,
            { new: true, runValidators: true })

        if (!resume) {
            return res.status(404).json({
                success: false,
                message: "Resume not found"
            });
        }

        return res.status(200).json({
            success: true,
            resume
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
}