import JobApplication from "../models/JobApplication.js";

export const getDashboardStats = async (req, res) => {
    try {
        const totalApplications = await JobApplication.countDocuments({
            user: req.userId
        });

        const scheduledInterviews = await JobApplication.countDocuments({
            user: req.userId,
            status: "Interview",
            interviewDate: { $gte: new Date() }
        });

        res.status(200).json({
            success: true,
            stats: {
                totalApplications,
                scheduledInterviews
            }
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};