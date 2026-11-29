import JobApplication from "../models/JobApplication.js";




export const addJobApplication = async (req, res) => {
    try {
        const {
            companyName,
            jobTitle,
            jobLocation,
            jobType,
            jobUrl,
            salary,
            status,
            appliedDate,
            interviewDate,
            notes
        } = req.body;

        if (!companyName || !jobTitle) {
            return res.status(400).json({
                success: false,
                message: "Company name and job title are required."
            });
        }

        const jobApplication = await JobApplication.create({
            user: req.userId,
            companyName,
            jobTitle,
            jobLocation,
            jobType,
            jobUrl,
            salary,
            status,
            appliedDate,
            interviewDate,
            notes
        });

        res.status(201).json({
            success: true,
            message: "Job application added successfully!",
            jobApplication
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const getJobApplications = async (req, res) => {
    try {
        const applications = await JobApplication.find({
            user: req.userId
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const updateJobApplication = async (req, res) => {
    try {
        const application = await JobApplication.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.userId
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Job application not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Job application updated successfully!",
            application
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



export const deleteJobApplication = async (req, res) => {
    try {
        const application = await JobApplication.findOneAndDelete({
            _id: req.params.id,
            user: req.userId
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Job application not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Job application deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};