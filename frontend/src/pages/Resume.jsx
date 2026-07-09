import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const ScoreRing = ({ score }) => {
  const color = score >= 75 ? "text-stage-offer" : score >= 50 ? "text-stage-interview" : "text-stage-rejected";
  return (
    <div className={`font-display text-4xl font-bold ${color}`}>
      {score}
      <span className="text-lg text-slate-500 font-body">/100</span>
    </div>
  );
};

const Resume = () => {
  const [resumeText, setResumeText] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const fetchResume = async () => {
      const { data } = await api.get("/auth/resume");
      setResumeText(data.resumeText || "");
      setLoading(false);
    };
    fetchResume();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    await api.put("/auth/resume", { resumeText });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAnalyze = async () => {
    setError("");
    setAnalyzing(true);
    setAnalysis(null);
    try {
      await api.put("/auth/resume", { resumeText });
      const { data } = await api.post("/ai/resume-analysis");
      setAnalysis(data);
    } catch (err) {
      setError(err.response?.data?.message || "Analysis failed");
    } finally {
      setAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <p className="text-center text-slate-500 mt-10">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-display text-2xl font-bold text-slate-100 mb-1">Resume</h1>
        <p className="text-slate-400 text-sm mb-6">
          Paste your resume text here. It powers AI match scoring and cover letter generation across your applications.
        </p>

        <div className="card p-6 mb-6">
          <label className="label">Resume text</label>
          <textarea
            rows="14"
            className="input-field font-mono text-sm"
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste the full text of your resume here..."
          />
          <div className="flex items-center gap-3 mt-4">
            <button onClick={handleSave} disabled={saving} className="btn-secondary">
              {saving ? "Saving..." : "Save resume"}
            </button>
            <button onClick={handleAnalyze} disabled={analyzing || resumeText.trim().length < 30} className="btn-primary">
              {analyzing ? "Analyzing..." : "Run ATS analysis"}
            </button>
            {saved && <span className="text-sm text-stage-offer">Saved ✓</span>}
          </div>
        </div>

        {error && (
          <div className="mb-6 text-sm text-stage-rejected bg-stage-rejected/10 border border-stage-rejected/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        {analysis && (
          <div className="card p-6 space-y-6">
            <div className="flex items-center gap-6">
              <ScoreRing score={analysis.atsScore} />
              <div>
                <p className="font-display font-semibold text-slate-100">ATS compatibility score</p>
                <p className="text-sm text-slate-400">How well this resume is likely to parse and rank in applicant tracking systems.</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold text-stage-offer mb-2">Strengths</p>
                <ul className="space-y-1.5 text-sm text-slate-300 list-disc list-inside">
                  {analysis.strengths?.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-stage-rejected mb-2">Weaknesses</p>
                <ul className="space-y-1.5 text-sm text-slate-300 list-disc list-inside">
                  {analysis.weaknesses?.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-signal-500 mb-2">Suggestions</p>
              <ul className="space-y-1.5 text-sm text-slate-300 list-disc list-inside">
                {analysis.suggestions?.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Resume;
