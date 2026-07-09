const express = require("express");
const router = express.Router();
const {
  getApplications,
  getStats,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");
const { protect } = require("../middleware/auth");

router.use(protect);

router.get("/", getApplications);
router.get("/stats", getStats);
router.post("/", createApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

module.exports = router;
