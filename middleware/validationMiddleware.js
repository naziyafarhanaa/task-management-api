// Validate Register
exports.validateRegister = (req, res, next) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  if (!email.includes('@')) {
    return res.status(400).json({ message: 'Please enter a valid email' });
  }

  next();
};

// Validate Login
exports.validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  next();
};

// Validate Project
exports.validateProject = (req, res, next) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Project name is required' });
  }

  next();
};

// Validate Task
exports.validateTask = (req, res, next) => {
  const { title, project } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Task title is required' });
  }

  if (!project) {
    return res.status(400).json({ message: 'Project ID is required' });
  }

  next();
};