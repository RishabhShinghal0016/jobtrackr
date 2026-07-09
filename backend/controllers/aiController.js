const Application = require("../models/Application");
const { getOpenAIClient, parseJSONResponse } = require("../config/openai");

const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

const requireResume = (req, res) => {
  if (!req.user.resumeText || req.user.resumeText.trim().length < 30) {
    res.status(400).json({
      message: "Add your resume text on the Resume page before using AI tools.",
    });
    return false;
  }
  return true;
};

// @route POST /api/ai/resume-analysis
// Analyzes the user's stored resume for ATS-friendliness.
const analyzeResume = async (req, res) => {
  const openai = getOpenAIClient();
  if (!openai) {
    return res.status(500).json({ message: "OPENAI_API_KEY is not configured on the server." });
  }
  if (!requireResume(req, res)) return;

  try {
    const completion = await openai.chat.completions.create({
      model: MODEL,
      temperature: 0.3,
      messages: [
        {
          role: "system",
          content:
            "You are an ATS (Applicant Tracking System) resume reviewer. Respond with ONLY valid JSON, no prose, no markdown fences. Schema: {\"atsScore\": number (0-100), \"strengths\": string[3-5 items], \"weaknesses\": string[3-5 items], \"suggestions\": string[3-6 items, actionable]}",
        },
        {
          role: "user",
          content: `Review this resume for ATS compatibility and overall strength:\n\n${req.user.resumeText}`,
        },
      ],
    });

    const result = parseJSONResponse(completion.choices[0].message.content);
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "AI resume analysis failed", error: err.message });
  }
};

// @route POST /api/ai/match-score  { applicationId }
// Scores how well the user's resume matches a specific application's job description.
const matchScore = async (req, res) => {
  const openai = getOpenAIClient();
  if (!openai) {
    return res.status(500).json({ message: "OPENAI_API_KEY is not configured on the server." });
  }
  if (!requireResume(req, res)) return;

  try {
    const { applicationId } = req.body;
    const application = await Application.findOne({ _id: applicationId, user: req.user._id });
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }
    if (!application.jobDescription || application.jobDescription.trim().length < 30) {
      return res.status(400).json({ message: "Add a job description to this application first." });
    }

    const completion = await openai.chat.completions.create({
      model: MODEL,
      temperature: 0.3,
      messages: [
        {
          role: "system",
          content:
            "You compare a candidate resume against a job description. Respond with ONLY valid JSON, no prose, no markdown fences. Schema: {\"score\": number (0-100, overall fit), \"matchedSkills\": string[], \"missingSkills\": string[], \"summary\": string (2-3 sentences)}",
        },
        {
          role: "user",
          content: `RESUME:\n${req.user.resumeText}\n\nJOB DESCRIPTION (${application.role} at ${application.company}):\n${application.jobDescription}`,
        },
      ],
    });

    const result = parseJSONResponse(completion.choices[0].message.content);

    application.matchScore = result.score;
    application.matchedSkills = result.matchedSkills || [];
    application.missingSkills = result.missingSkills || [];
    await application.save();

    res.json({ ...result, applicationId: application._id });
  } catch (err) {
    res.status(500).json({ message: "AI match scoring failed", error: err.message });
  }
};

// @route POST /api/ai/cover-letter  { applicationId }
// Generates a tailored cover letter for a specific application.
const generateCoverLetter = async (req, res) => {
  const openai = getOpenAIClient();
  if (!openai) {
    return res.status(500).json({ message: "OPENAI_API_KEY is not configured on the server." });
  }
  if (!requireResume(req, res)) return;

  try {
    const { applicationId } = req.body;
    const application = await Application.findOne({ _id: applicationId, user: req.user._id });
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    const completion = await openai.chat.completions.create({
      model: MODEL,
      temperature: 0.6,
      messages: [
        {
          role: "system",
          content:
            "You write concise, specific, non-generic cover letters (250-350 words) in plain text. No placeholders like [Company Name] — use the real details given. No markdown, just the letter body.",
        },
        {
          role: "user",
          content: `Candidate name: ${req.user.name}\nResume:\n${req.user.resumeText}\n\nTarget role: ${application.role}\nCompany: ${application.company}\nJob description: ${application.jobDescription || "Not provided — write generally based on the role and company."}`,
        },
      ],
    });

    const coverLetter = completion.choices[0].message.content.trim();

    application.coverLetter = coverLetter;
    await application.save();

    res.json({ coverLetter, applicationId: application._id });
  } catch (err) {
    res.status(500).json({ message: "AI cover letter generation failed", error: err.message });
  }
};

module.exports = { analyzeResume, matchScore, generateCoverLetter };
