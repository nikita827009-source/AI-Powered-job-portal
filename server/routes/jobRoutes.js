const express = require('express');
const { getJobs, getJobById, createJob, updateJob, deleteJob } = require('../controllers/jobController');
const { protect, authorizeRoles } = require('../middlewares/authMiddleware');

const router = express.Router();

router.route('/')
  .get(getJobs)
  .post(protect, authorizeRoles('Recruiter', 'Admin'), createJob);

router.route('/:id')
  .get(getJobById)
  .put(protect, authorizeRoles('Recruiter', 'Admin'), updateJob)
  .delete(protect, authorizeRoles('Recruiter', 'Admin'), deleteJob);

module.exports = router;
