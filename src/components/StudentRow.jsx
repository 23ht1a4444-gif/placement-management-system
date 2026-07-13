import React from 'react';

function StudentRow({ index, student }) {
  return (
    <tr className="student-table-row">
      <td>{index}</td>
      <td className="highlight-text">{student.fullName}</td>
      <td>{student.email}</td>
      <td>{student.mobile}</td>
      <td>{student.branch || 'N/A'}</td>
      <td><span className="badge">{student.graduationYear || 'N/A'}</span></td>
    </tr>
  );
}

export default StudentRow;