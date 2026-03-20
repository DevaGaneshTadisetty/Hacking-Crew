import React from 'react';

const Navbar = () => {
  return (
    <nav style={{ padding: '1rem', backgroundColor: '#1e293b', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>ShieldDelivery</div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <a href="/" style={{ color: 'white', textDecoration: 'none' }}>Home</a>
        <a href="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</a>
      </div>
    </nav>
  );
};

export default Navbar;