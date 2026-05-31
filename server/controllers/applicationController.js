const Application = require('../models/Application');
const Job = require('../models/Job');

// Apply for a job (Protected: Candidate)
const applyForJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { resumeUrl } = req.body;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const existingApplication = await Application.findOne({ candidateId: req.user._id, jobId });
    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Placeholder for AI Match Score logic
    const aiMatchScore = Math.floor(Math.random() * 100); // Mock score
    const aiMatchReasoning = "This is a mock reasoning. The candidate's skills closely align with the requirements.";

    const application = await Application.create({
      candidateId: req.user._id,
      jobId,
      resumeUrl,
      aiMatchScore,
      aiMatchReasoning
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get jobs candidate applied to (Protected: Candidate)
const getCandidateApplications = async (req, res) => {
  try {
    const applications = await Application.find({ candidateId: req.user._id }).populate('jobId');
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get applications for a specific job (Protected: Recruiter, Owner)
const getJobApplications = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findById(jobId);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    if (job.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view these applications' });
    }
    
    const applications = await Application.find({ jobId })
      .populate('candidateId', 'name email profile')
      .sort({ aiMatchScore: -1 }); // Sort by highest AI score
      
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update application status (Protected: Recruiter)
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('jobId');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    if (application.jobId.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }
    
    application.status = status;
    await application.save();
    
    res.json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { applyForJob, getCandidateApplications, getJobApplications, updateApplicationStatus };
