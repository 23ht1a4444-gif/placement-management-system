import React, { useState, useEffect } from 'react';
import JobCard from '../components/JobCard';
import StudentRow from '../components/StudentRow';
import Spinner from '../components/Spinner';

function Home({ usersList }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // Bonus 1: Search state
  const [sortOrder, setSortOrder] = useState('asc'); // Bonus 2: Sort state

  // Module 4 & 5: useEffect for fetching mock dynamic jobs API
  useEffect(() => {
    // Standard public api to fetch list of items (DummyJSON or similar)
    fetch('https://dummyjson.com/products/category/smartphones?limit=6')
      .then((res) => {
        if (!res.ok) throw new Error("Could not fetch data from placement remote registry.");
        return res.json();
      })
      .then((data) => {
        // Mapping generic product API fields into placement job formats
        const mappedJobs = data.products.map((item) => ({
          id: item.id,
          title: `${item.title} Developer`,
          company: `${item.brand || "TechCorp"} Inc.`,
          location: item.id % 2 === 0 ? "Remote" : "Hyderabad",
          price: `$${(item.price * 10).toLocaleString()}/year`,
          desc: item.description
        }));
        setJobs(mappedJobs);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Bonus 1: Search Filter Logic
  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Bonus 2: Sorting Logic
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    if (sortOrder === 'asc') return a.title.localeCompare(b.title);
    return b.title.localeCompare(a.title);
  });

  return (
    <div className="dashboard-view">
      {/* Search and Sort controls layout */}
      <div className="controls-container" style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="🔍 Search Jobs by Title or Company..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
          style={{ flex: 1, padding: '10px' }}
        />
        <select onChange={(e) => setSortOrder(e.target.value)} style={{ padding: '10px' }}>
          <option value="asc">Sort A-Z</option>
          <option value="desc">Sort Z-A</option>
        </select>
      </div>

      {loading ? (
        <div className="loading-container" style={{ textAlign: 'center', padding: '50px' }}>
          <Spinner /> <p>Connecting placement servers...</p>
        </div>
      ) : error ? (
        <div className="alert-error">{error}</div>
      ) : (
        <>
          <section style={{ marginBottom: '30px' }}>
            <h3>Registered Students Database</h3>
            {usersList.length === 0 ? (
              <div className="empty-state">
                <p>📭 Database is empty. Register a candidate from registration module.</p>
              </div>
            ) : (
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>S.No</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Branch</th>
                    <th>Grad Year</th>
                  </tr>
                </thead>
                <tbody>
                  {usersList.map((user, index) => (
                    <StudentRow key={index} index={index + 1} student={user} />
                  ))}
                </tbody>
              </table>
            )}
          </section>

          <section>
            <h3>Live Hiring Openings ({sortedJobs.length})</h3>
            <div className="jobs-grid">
              {sortedJobs.map((job) => (
                <JobCard 
                  key={job.id} 
                  id={job.id} 
                  title={job.title} 
                  company={job.company} 
                  location={job.location} 
                />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Home;