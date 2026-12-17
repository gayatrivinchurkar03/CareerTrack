import { useState } from "react";
import { X, Save } from "lucide-react";

const initialForm = {
  companyName: "",
  jobRole: "",
  location: "",
  salary: "",
  applicationDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  jobLink: "",
  notes: ""
};

export default function ApplicationForm({
  application, onSave, onClose, saving
}) {

    const [form, setForm] = useState(() => {
  if (application) {
    return {
      ...initialForm,
      ...application,
      applicationDate:
        application.applicationDate?.slice(0, 10) || ""
    };
  }
  return initialForm;
});
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      companyName: form.companyName.trim(),
      jobRole: form.jobRole.trim()
    });
  };

  return (
    <div className="modal-overlay">
      <section className="modal" role="dialog"
        aria-modal="true" aria-labelledby="form-title">
        <div className="modal-header">
          <h2 id="form-title">
            {application ? "Edit Application" : "New Application"}
          </h2>
          <button className="icon-btn" onClick={onClose}
            aria-label="Close" disabled={saving}>
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <label>
              Company Name *
              <input name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="e.g. Infosys"
                required />
            </label>

            <label>
              Job Role *
              <input name="jobRole"
                value={form.jobRole}
                onChange={handleChange}
                placeholder="e.g. Software Developer"
                required />
            </label>

            <label>
              Location
              <input name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Hyderabad" />
            </label>

            <label>
              Expected Salary
              <input name="salary"
                value={form.salary}
                onChange={handleChange}
                placeholder="e.g. 4 LPA" />
            </label>

            <label>
              Application Date
              <input type="date" name="applicationDate"
                value={form.applicationDate}
                onChange={handleChange} required />
            </label>

            <label>
              Status
              <select name="status"
                value={form.status}
                onChange={handleChange}>
                <option>Applied</option>
                <option>Interview Scheduled</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>
            </label>

            <label className="full-width">
              Job Link
              <input type="url" name="jobLink"
                value={form.jobLink}
                onChange={handleChange}
                placeholder="https://..." />
            </label>

            <label className="full-width">
              Notes
              <textarea name="notes" rows="3"
                value={form.notes}
                onChange={handleChange}
                placeholder="Interview details, follow-ups..." />
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="secondary-btn"
              onClick={onClose} disabled={saving}>
              Cancel
            </button>
            <button type="submit" className="primary-btn"
              disabled={saving}>
              <Save size={17} />
              {saving ? "Saving..." : "Save Application"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}