import React from 'react';
import { useNavigate } from 'react-router-dom';

function JobCard({ id, title, company, location }) {
  const navigate = useNavigate();

  return (
    <div className="job-card-element" style={{ padding: '20px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
      <h4>{title}</h4>
      <p style={{ margin: '5px 0' }}>🏢 {company}</p>
      <p style={{ margin: '5px 0', color: '#6b7280' }}>📍 {location}</p>
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        {/* Module 3 View Button */}
        <button 
          onClick={() => navigate(`/job/${id}`)} 
          style={{ background: '#e5e7eb', color: '#1f2937', padding: '8px 12px', flex: 1 }}
        >
          View Specs
        </button>
        <button 
          style={{ background: '#4f46e5', color: 'white', padding: '8px 12px', flex: 1 }}
          onClick={() => alert(`Applied for ${title}`)}
        >
          Apply
        </button>
      </div>
    </div>
  );
}

export default JobCard;