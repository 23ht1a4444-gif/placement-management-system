import React from 'react';
import JobCard from '../components/JobCard';
import StudentRow from '../components/StudentRow';
// Spelling corrected from StarCard to StatCard
import StatCard from '../components/statcard'; 

function Home({ usersList }) {
  return (
    <div className="dashboard-view">
      {/* Day-42 Bonus: Summary cards using StatCard with props */}
      <div className="stats-grid">
        <StatCard title="Total Candidates" count={usersList.length} color="blue" />
        <StatCard title="Active Jobs" count="12" color="green" />
        <StatCard title="Companies Onboard" count="5" color="orange" />
      </div>

      <div className="dashboard-content">
        <section style={{ marginBottom: '30px' }}>
          <h3>Registered Students Directory</h3>
          
          {/* Day-42: Empty State Handling using Ternary Operator */}
          {usersList.length === 0 ? (
            <div className="empty-state">
              <p>📭 No student records available. Register a user to view database lists.</p>
            </div>
          ) : (
            <div className="table-responsive">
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
                  {/* Day-42: List Rendering using map() and key */}
                  {usersList.map((user, index) => (
                    <StudentRow key={index} index={index + 1} student={user} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section>
          <h3>Featured Jobs</h3>
          <div className="jobs-grid">
            <JobCard title="Frontend Developer" company="React Tech" location="Remote" />
            <JobCard title="Software Engineer Trainee" company="Vite Corp" location="Hyderabad" />
          </div>
        </section>
      </div>
    </div>
  );
}

export default Home;