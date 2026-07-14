import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Spinner from '../components/Spinner';

function JobDetails() {
  const { id } = useParams(); // Retrieves selected record ID
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Selected job record not found on servers.");
        return res.json();
      })
      .then((data) => {
        setJob({
          id: data.id,
          title: `${data.title} Engineer`,
          company: data.brand || "Global Solutions",
          location: data.id % 2 === 0 ? "Remote" : "On-Site Office",
          salary: `$${(data.price * 10).toLocaleString()}/year`,
          desc: data.description,
          rating: data.rating,
          category: data.category
        });
        setLoading(false);

        // Bonus 4: Save to recently viewed inside local storage
        const recents = JSON.parse(localStorage.getItem('recentViews') || '[]');
        const updated = [data.id, ...recents.filter(x => x !== data.id)].slice(0, 5);
        localStorage.setItem('recentViews', JSON.stringify(updated));
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}><Spinner /> Loading Details...</div>;
  if (error) return <div className="alert-error" style={{ margin: '30px' }}>{error} <br/><button onClick={() => navigate('/')}>Back to Portal</button></div>;

  return (
    <div className="auth-card" style={{ maxWidth: '700px' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '15px', padding: '8px 15px', background: '#e5e7eb' }}>← Return to Feed</button>
      <h2>💼 Placement Job Specifications</h2>
      <hr style={{ margin: '15px 0', borderColor: '#e5e7eb' }} />
      
      <div className="job-specs" style={{ lineHeight: '1.8' }}>
        <p><b>Opportunity ID:</b> #US-{job.id}</p>
        <p><b>Position Title:</b> {job.title}</p>
        <p><b>Hiring Brand:</b> {job.company}</p>
        <p><b>Domain Category:</b> {job.category}</p>
        <p><b>Compensation Range:</b> <span style={{ color: '#047857', fontWeight: 'bold' }}>{job.salary}</span></p>
        <p><b>Hiring Model:</b> {job.location}</p>
        <p><b>Company Rating:</b> ⭐ {job.rating} / 5</p>
        <p><b>Role Description:</b> {job.desc}</p>
      </div>

      <button className="btn-primary" style={{ marginTop: '20px', width: '100%' }} onClick={() => alert("Resume application pipeline triggered!")}>Apply Instantly</button>
    </div>
  );
}

export default JobDetails;