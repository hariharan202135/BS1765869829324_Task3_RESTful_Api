const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} = require("../controllers/userController");

// CREATE user
router.post("/users", createUser);

// READ all users
router.get("/users", getUsers);

// READ user by ID
router.get("/users/:id", getUserById);

// UPDATE user
router.put("/users/:id", updateUser);

// DELETE user
router.delete("/users/:id", deleteUser);

module.exports = router;
