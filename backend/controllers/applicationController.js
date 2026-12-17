const Application = require("../models/Application");

const allowedFields = [
    "companyName",
    "jobRole",
    "location",
    "salary",
    "applicationDate",
    "status",
    "jobLink",
    "notes"
];

const getApplicationData = (body) => {
    return Object.fromEntries(
        allowedFields
            .filter(field => Object.hasOwn(body, field))
            .map(field => [field, body[field]])
    );
};

// Create application
exports.createApplication = async (req, res, next) => {
    try {
        const application = await Application.create(
            getApplicationData(req.body)
        );

        res.status(201).json(application);
    } catch (error) {
        next(error);
    }
};

// Get all applications
exports.getApplications = async (req, res, next) => {
    try {
        const applications = await Application.find()
            .sort({ createdAt: -1 });

        res.status(200).json(applications);
    } catch (error) {
        next(error);
    }
};

// Get single application
exports.getApplicationById = async (req, res, next) => {
    try {
        const application = await Application.findById(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);
    } catch (error) {
        next(error);
    }
};

// Update application
exports.updateApplication = async (req, res, next) => {
    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            getApplicationData(req.body),
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json(application);
    } catch (error) {
        next(error);
    }
};

// Delete application
exports.deleteApplication = async (req, res, next) => {
    try {
        const application = await Application.findByIdAndDelete(
            req.params.id
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.status(200).json({
            message: "Application deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};