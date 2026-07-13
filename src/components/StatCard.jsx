import React from 'react';

function StarCard({ title, count, color }) {
  return (
    <div className={`star-card border-${color}`}>
      <div className="star-card-body">
        <h5>{title}</h5>
        <h2 className={`text-${color}`}>{count}</h2>
      </div>
    </div>
  );
}

export default StarCard;