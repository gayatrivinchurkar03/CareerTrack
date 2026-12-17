import { Briefcase, Send, CalendarDays, CheckCircle, XCircle } from 'lucide-react';

const Dashboard = ({ applications }) => {
  const total = applications.length;
  const applied = applications.filter(a => a.status === 'Applied').length;
  const interviewScheduled = applications.filter(
    a => a.status === 'Interview Scheduled'
  ).length;
  const selected = applications.filter(a => a.status === 'Selected').length;
  const rejected = applications.filter(a => a.status === 'Rejected').length;

  const cards = [
    {
      label: 'Total Applications',
      count: total,
      icon: <Briefcase />,
      statusClass: 'total'
    },
    {
      label: 'Applied',
      count: applied,
      icon: <Send />,
      statusClass: 'applied'
    },
    {
      label: 'Interview Scheduled',
      count: interviewScheduled,
      icon: <CalendarDays />,
      statusClass: 'interview-scheduled'
    },
    {
      label: 'Selected',
      count: selected,
      icon: <CheckCircle />,
      statusClass: 'selected'
    },
    {
      label: 'Rejected',
      count: rejected,
      icon: <XCircle />,
      statusClass: 'rejected'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-grid">
        {cards.map((card, index) => (
          <div key={index} className={`stat-card ${card.statusClass}`}>
            <div className="stat-icon">{card.icon}</div>
            <div className="stat-content">
              <h3>{card.label}</h3>
              <p>{card.count}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
