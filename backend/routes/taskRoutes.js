const express = require("express");
const router = express.Router();

const {
  createTask,
  getAllTasks,
  getMyTasks,
  getTaskById,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");
const  authorize  = require("../middleware/roleMiddleware");

router.use(protect);

router.post("/", authorize("Admin"), createTask);
router.get("/", authorize("Admin"), getAllTasks);
router.get("/my-tasks", authorize("Employee"), getMyTasks); // "/:id" se upar
router.get("/:id", authorize("Admin", "Employee"), getTaskById);
router.put("/:id/status", authorize("Admin", "Employee"), updateTaskStatus);
router.delete("/:id", authorize("Admin"), deleteTask);

module.exports = router;












