import {
  Pencil, Trash2, MapPin, CalendarDays,
  ExternalLink, Briefcase
} from "lucide-react";

export default function ApplicationList({
  applications, onEdit, onDelete
}) {
  if (applications.length === 0) {
    return (
      <div className="empty-state">
        <Briefcase size={42} />
        <h3>No applications found</h3>
        <p>Add an application or change your search filters.</p>
      </div>
    );
  }

  return (
    <div className="application-grid">
      {applications.map((app) => (
        <article className="application-card" key={app._id}>
          <div className="application-top">
            <div className="company-avatar">
              {app.companyName.charAt(0).toUpperCase()}
            </div>

            <div className="company-info">
              <h3>{app.companyName}</h3>
              <p>{app.jobRole}</p>
            </div>

            <span className={
              `status-badge ${app.status.toLowerCase().replaceAll(" ", "-")}`
            }>
              {app.status}
            </span>
          </div>

          <div className="application-details">
            <p>
              <MapPin size={16} />
              {app.location || "Location not specified"}
            </p>
            <p>
              <CalendarDays size={16} />
              {app.applicationDate
                ? new Date(app.applicationDate).toLocaleDateString("en-IN")
                : "No date"}
            </p>
            <p>Salary: {app.salary || "Not specified"}</p>
          </div>

          {app.notes && <p className="notes">{app.notes}</p>}

          <div className="card-actions">
            {app.jobLink && /^https?:\/\//i.test(app.jobLink) && (
              <a href={app.jobLink} target="_blank"
                rel="noopener noreferrer" className="job-link">
                <ExternalLink size={15} /> Job Link
              </a>
            )}

            <div className="action-buttons">
              <button className="icon-btn"
                title="Edit application"
                aria-label="Edit application"
                onClick={() => onEdit(app)}>
                <Pencil size={18} />
              </button>

              <button className="icon-btn delete-btn"
                title="Delete application"
                aria-label="Delete application"
                onClick={() => onDelete(app._id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}