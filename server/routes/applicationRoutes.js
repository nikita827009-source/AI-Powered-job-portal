const express = require('express');
const { applyForJob, getCandidateApplications, getJobApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/:jobId', protect, authorizeRoles('Candidate'), applyForJob);
router.get('/candidate', protect, authorizeRoles('Candidate'), getCandidateApplications);
router.get('/job/:jobId', protect, authorizeRoles('Recruiter', 'Admin'), getJobApplications);
router.put('/:id/status', protect, authorizeRoles('Recruiter', 'Admin'), updateApplicationStatus);

module.exports = router;
