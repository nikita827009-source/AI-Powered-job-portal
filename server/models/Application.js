const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  candidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  resumeUrl: {
    type: String,
    required: true, // The resume specific to this application
  },
  status: {
    type: String,
    enum: ['Applied', 'Reviewing', 'Shortlisted', 'Rejected', 'Hired'],
    default: 'Applied',
  },
  aiMatchScore: {
    type: Number,
    min: 0,
    max: 100,
  },
  aiMatchReasoning: String,
  appliedAt: {
    type: Date,
    default: Date.now,
  }
}, { timestamps: true });

const Application = mongoose.model('Application', applicationSchema);
module.exports = Application;
