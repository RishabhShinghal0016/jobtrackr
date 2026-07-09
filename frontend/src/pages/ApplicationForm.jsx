import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import AIToolsPanel from "../components/AIToolsPanel";
import api from "../api/axios";

const emptyForm = {
  company: "",
  role: "",
  status: "Applied",
  location: "",
  jobUrl: "",
  jobDescription: "",
  appliedDate: new Date().toISOString().slice(0, 10),
  source: "",
  notes: "",
};

const ApplicationForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!isEdit) return;
    const fetchOne = async () => {
      const { data } = await api.get("/applications", { params: {} });
      const found = data.find((a) => a._id === id);
      if (found) {
        setForm({
          ...found,
          appliedDate: new Date(found.appliedDate).toISOString().slice(0, 10),
        });
      }
      setLoading(false);
    };
    fetchOne();
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      if (isEdit) {
        await api.put(`/applications/${id}`, form);
      } else {
        await api.post("/applications", form);
      }
      navigate("/applications");
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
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
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="font-display text-2xl font-bold text-slate-100 mb-6">
          {isEdit ? "Edit application" : "Add application"}
        </h1>

        {error && (
          <div className="mb-4 text-sm text-stage-rejected bg-stage-rejected/10 border border-stage-rejected/30 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Company</label>
              <input name="company" required className="input-field" value={form.company} onChange={handleChange} />
            </div>
            <div>
              <label className="label">Role</label>
              <input name="role" required className="input-field" value={form.role} onChange={handleChange} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Status</label>
              <select name="status" className="input-field" value={form.status} onChange={handleChange}>
                <option>Applied</option>
                <option>Interview</option>
                <option>Offer</option>
                <option>Rejected</option>
              </select>
            </div>
            <div>
              <label className="label">Applied date</label>
              <input
                type="date"
                name="appliedDate"
                className="input-field"
                value={form.appliedDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Location</label>
              <input name="location" className="input-field" value={form.location} onChange={handleChange} placeholder="Noida, India" />
            </div>
            <div>
              <label className="label">Source</label>
              <input name="source" className="input-field" value={form.source} onChange={handleChange} placeholder="LinkedIn, Naukri..." />
            </div>
          </div>

          <div>
            <label className="label">Job URL</label>
            <input name="jobUrl" className="input-field" value={form.jobUrl} onChange={handleChange} placeholder="https://..." />
          </div>

          <div>
            <label className="label">Job description</label>
            <textarea
              name="jobDescription"
              rows="6"
              className="input-field"
              value={form.jobDescription}
              onChange={handleChange}
              placeholder="Paste the job description here to unlock AI match scoring and tailored cover letters."
            />
          </div>

          <div>
            <label className="label">Notes</label>
            <textarea name="notes" rows="4" className="input-field" value={form.notes} onChange={handleChange} />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? "Saving..." : isEdit ? "Save changes" : "Add application"}
            </button>
            <button type="button" onClick={() => navigate("/applications")} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>

        {isEdit && <AIToolsPanel applicationId={id} />}
      </main>
    </div>
  );
};

export default ApplicationForm;
