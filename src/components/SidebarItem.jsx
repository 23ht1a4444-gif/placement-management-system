import React from 'react';

export default function SidebarItem({ icon, label, active }) {
  return (
    <div className={`sidebar-item ${active ? 'active' : ''}`}>
      <span>{icon}</span> {label}
    </div>
  );
}