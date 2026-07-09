const express = require("express");
const router = express.Router();
const { analyzeResume, matchScore, generateCoverLetter } = require("../controllers/aiController");
const { protect } = require("../middleware/auth");

router.use(protect);

router.post("/resume-analysis", analyzeResume);
router.post("/match-score", matchScore);
router.post("/cover-letter", generateCoverLetter);

module.exports = router;
