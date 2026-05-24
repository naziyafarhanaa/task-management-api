const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { validateProject } = require('../middleware/validationMiddleware');
const {
  createProject,
  getProjects,
  updateProject,
  deleteProject
} = require('../controllers/projectController');

router.post('/', protect, validateProject, createProject);
router.get('/', protect, getProjects);
router.put('/:id', protect, updateProject);
router.delete('/:id', protect, deleteProject);

module.exports = router;