import React from 'react';

function JobCard({ title, company, location }) {
  return (
    <div className="job-card-element">
      <div className="job-badge">Full Time</div>
      <h4>{title}</h4>
      <p className="company-title">🏢 {company}</p>
      <p className="location-text">📍 {location}</p>
      <button className="btn-apply-now" onClick={() => alert(`Applied for ${title}`)}> Apply Now </button>
    </div>
  );
}

export default JobCard;