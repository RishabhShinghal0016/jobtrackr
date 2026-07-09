const Application = require("../models/Application");

// @route GET /api/applications
const getApplications = async (req, res) => {
  try {
    const { status, search } = req.query;
    const filter = { user: req.user._id };

    if (status && status !== "All") {
      filter.status = status;
    }
    if (search) {
      filter.$or = [
        { company: { $regex: search, $options: "i" } },
        { role: { $regex: search, $options: "i" } },
      ];
    }

    const applications = await Application.find(filter).sort({ appliedDate: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route GET /api/applications/stats
const getStats = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id });
    const stats = {
      total: applications.length,
      Applied: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0,
    };
    applications.forEach((app) => {
      stats[app.status] = (stats[app.status] || 0) + 1;
    });
    res.json(stats);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route POST /api/applications
const createApplication = async (req, res) => {
  try {
    const { company, role, status, location, jobUrl, jobDescription, appliedDate, notes, source } = req.body;

    if (!company || !role) {
      return res.status(400).json({ message: "Company and role are required" });
    }

    const application = await Application.create({
      user: req.user._id,
      company,
      role,
      status,
      location,
      jobUrl,
      jobDescription,
      appliedDate,
      notes,
      source,
    });

    res.status(201).json(application);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route PUT /api/applications/:id
const updateApplication = async (req, res) => {
  try {
    const application = await Application.findOne({ _id: req.params.id, user: req.user._id });
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    Object.assign(application, req.body);
    await application.save();
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// @route DELETE /api/applications/:id
const deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.json({ message: "Application deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  getApplications,
  getStats,
  createApplication,
  updateApplication,
  deleteApplication,
};
