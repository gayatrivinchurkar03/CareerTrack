import { useState, useEffect } from "react";
import { Briefcase, Plus, Search, Filter } from "lucide-react";
import Dashboard from "./components/Dashboard";
import ApplicationForm from "./components/ApplicationForm";
import ApplicationList from "./components/ApplicationList";
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication
} from "./services/applicationService";
import "./App.css";

export default function App() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const data = await getApplications();
        if (isMounted) {
          setApplications(data);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load applications. Check the backend server.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSave = async (form) => {
    try {
      setSaving(true);
      setError("");
      setMessage("");

      if (!form.companyName || !form.jobRole) {
        setError("Company name and job role are required.");
        return;
      }

      if (editing) {
        const updated = await updateApplication(editing._id, form);
        setApplications((previous) =>
          previous.map((app) =>
            app._id === updated._id ? updated : app
          )
        );
        setMessage("Application updated successfully.");
      } else {
        const created = await createApplication(form);
        setApplications((previous) => [created, ...previous]);
        setMessage("Application added successfully.");
      }

      setShowForm(false);
      setEditing(null);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save application.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) {
      return;
    }

    try {
      setError("");
      setMessage("");
      await deleteApplication(id);
      setApplications((previous) =>
        previous.filter((app) => app._id !== id)
      );
      setMessage("Application deleted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete application.");
    }
  };

  const handleEdit = (app) => {
    setEditing(app);
    setError("");
    setShowForm(true);
  };

  const filteredApplications = applications.filter((app) => {
    const query = search.toLowerCase().trim();

    const matchesSearch = [
      app.companyName, app.jobRole, app.location
    ].some((value) =>
      (value || "").toLowerCase().includes(query)
    );

    const matchesStatus = status === "All" || app.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <header className="navbar">
        <div className="brand">
          <div className="brand-icon">
            <Briefcase size={24} />
          </div>
          <div>
            <h1>CareerTrack</h1>
            <span>Job Application Manager</span>
          </div>
        </div>
        <span className="nav-label">My Workspace</span>
      </header>

      <main className="container">
        <section className="page-heading">
          <div>
            <span className="eyebrow">YOUR CAREER JOURNEY</span>
            <h2>Application Dashboard</h2>
            <p>Track your opportunities and stay organised.</p>
          </div>

          <button className="primary-btn"
            onClick={() => {
              setEditing(null);
              setError("");
              setShowForm(true);
            }}>
            <Plus size={20} /> Add Application
          </button>
        </section>

        <Dashboard applications={applications} />

        {error && (
          <div className="alert error-alert" role="alert">
            {error}
            <button onClick={() => setError("")}>Dismiss</button>
          </div>
        )}

        {message && (
          <div className="alert success-alert" role="status">
            {message}
            <button onClick={() => setMessage("")}>Dismiss</button>
          </div>
        )}

        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>My Applications</h2>
              <p>{filteredApplications.length} applications found</p>
            </div>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={19} />
              <input
                aria-label="Search applications"
                placeholder="Search company, role or location..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="filter-box">
              <Filter size={18} />
              <select aria-label="Filter by status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}>
                <option value="All">All Statuses</option>
                <option>Applied</option>
                <option>Interview Scheduled</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="empty-state">Loading applications...</div>
          ) : (
            <ApplicationList
              applications={filteredApplications}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>

      {showForm && (
        <ApplicationForm
          application={editing}
          onSave={handleSave}
          saving={saving}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}

      <footer>
        CareerTrack &copy; {new Date().getFullYear()} |
        Built with MERN Stack
      </footer>
    </>
  );
}