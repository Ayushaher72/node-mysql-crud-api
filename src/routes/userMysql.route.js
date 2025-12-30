const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
  getUserById,
} = require("../controllers/userMysql.controller"); 

router.post("/", createUser);
router.get("/", getUsers);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);
router.get("/:id", getUserById);

// const { verifyToken } = require("../middleware/auth.middleware");

// router.post("/", verifyToken, createUser);
// router.get("/", verifyToken, getUsers);
// router.get("/:id", verifyToken, getUserById);
// router.put("/:id", verifyToken, updateUser);
// router.delete("/:id", verifyToken, deleteUser);

module.exports = router;
