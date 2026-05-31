const Job = require('../models/Job');

// Get all jobs (Public)
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'Open' }).populate('recruiterId', 'companyName logoUrl');
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single job (Public)
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('recruiterId', 'companyName companyDescription logoUrl');
    if (job) {
      res.json(job);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a job (Protected: Recruiter)
const createJob = async (req, res) => {
  try {
    const { title, description, requirements, skillsRequired, salaryRange, location, jobType } = req.body;
    
    const job = await Job.create({
      recruiterId: req.user._id,
      title,
      description,
      requirements,
      skillsRequired,
      salaryRange,
      location,
      jobType,
    });
    
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update a job (Protected: Recruiter, Owner)
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (job) {
      if (job.recruiterId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized to update this job' });
      }
      
      const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(updatedJob);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a job (Protected: Recruiter, Owner)
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (job) {
      if (job.recruiterId.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'Not authorized to delete this job' });
      }
      
      await Job.findByIdAndDelete(req.params.id);
      res.json({ message: 'Job removed' });
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getJobs, getJobById, createJob, updateJob, deleteJob };
