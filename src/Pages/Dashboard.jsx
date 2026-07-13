// src/pages/Dashboard.jsx
import React from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import StudentRow from '../components/StudentRow';
import JobCard from '../components/JobCard';
import Button from '../components/Button';
import Footer from '../components/Footer';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="main-content">
        <Header title="Placement Management Dashboard" />
        
        <main className="content-body">
          {/* Stats Section */}
          <section className="stats-container">     
            <StatCard title="Total Students" count="1,200" icon="🎓" bgColor="#4e73df" />
            <StatCard title="Placed Students" count="850" icon="✅" bgColor="#1cc88a" />
            <StatCard title="Active Drives" count="15" icon="💼" bgColor="#36b9cc" />
          </section>

          {/* Jobs & Table Section */}
          <div className="dashboard-grid">
            <section className="table-section">
              <h3>Recent Placements</h3>
              <table className="custom-table">
                <thead>
                  <tr><th>Name</th><th>Branch</th><th>Company</th><th>Status</th></tr>
                </thead>
                <tbody>
                  <StudentRow name="Rahul" branch="CSE" company="TCS" status="Placed" />
                  <StudentRow name="Sita" branch="ECE" company="Infosys" status="Placed" />
                </tbody>
              </table>
            </section>

            <section className="jobs-section">
              <h3>Upcoming Drives</h3>
              <JobCard company="Google" role="SDE-1" packageAmount="25 LPA" />
              <JobCard company="Amazon" role="Cloud Engineer" packageAmount="18 LPA" />
              <Button label="View All Drives" onClick={() => alert('Loading..')} />
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
}