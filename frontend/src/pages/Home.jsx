import React from 'react';

const Home = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Welcome to Gig Insurance Platform</h1>
      <p>Automated income protection for delivery partners against extreme weather and disruptions.</p>
      <a href="/dashboard" style={{
        display: 'inline-block',
        marginTop: '20px',
        padding: '10px 20px',
        backgroundColor: '#4361ee',
        color: 'white',
        textDecoration: 'none',
        borderRadius: '8px'
      }}>
        Go to Worker Dashboard
      </a>
    </div>
  );
};

export default Home;