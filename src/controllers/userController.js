const store = require("../utils/store");
const {
  sendSuccess,
  sendCreated,
  sendNoContent,
  sendNotFound,
  sendBadRequest,
} = require("../utils/response");

// GET /api/v1/users
const getAllUsers = (req, res) => {
  const { role, search } = req.query;
  let result = [...store.users];

  if (role) {
    result = result.filter((u) => u.role === role);
  }

  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (u) =>
        u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }

  sendSuccess(res, result, "Users fetched successfully", 200, {
    total: result.length,
  });
};

// GET /api/v1/users/:id
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = store.users.find((u) => u.id === id);

  if (!user) return sendNotFound(res, "User");
  sendSuccess(res, user, "User fetched successfully");
};

// POST /api/v1/users
const createUser = (req, res) => {
  const { name, email, role = "user" } = req.body;

  const duplicate = store.users.find((u) => u.email === email);
  if (duplicate) {
    return sendBadRequest(res, "A user with this email already exists");
  }

  const newUser = {
    id: store.getNextUserId(),
    name,
    email,
    role,
    createdAt: new Date().toISOString(),
  };

  store.users.push(newUser);
  sendCreated(res, newUser, "User created successfully");
};

// PUT /api/v1/users/:id
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = store.users.findIndex((u) => u.id === id);

  if (index === -1) return sendNotFound(res, "User");

  const { name, email, role } = req.body;

  if (email) {
    const conflict = store.users.find((u) => u.email === email && u.id !== id);
    if (conflict) return sendBadRequest(res, "Email is already taken");
  }

  store.users[index] = {
    ...store.users[index],
    ...(name && { name }),
    ...(email && { email }),
    ...(role && { role }),
    updatedAt: new Date().toISOString(),
  };

  sendSuccess(res, store.users[index], "User updated successfully");
};

// DELETE /api/v1/users/:id
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const index = store.users.findIndex((u) => u.id === id);

  if (index === -1) return sendNotFound(res, "User");

  store.users.splice(index, 1);
  sendNoContent(res);
};

module.exports = { getAllUsers, getUserById, createUser, updateUser, deleteUser };
