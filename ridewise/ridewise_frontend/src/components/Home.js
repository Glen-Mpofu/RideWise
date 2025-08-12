import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.h1}>Welcome to RideWise</h1>
        <p>Compare prices and options instantly</p>

        <div style={styles.options}>
          <form action="/compare-rides" method="GET">
            <button type="submit" style={styles.optionBtn}>
              🚗 Compare Rides
            </button>
          </form>
          <form action="/compare-deliveries" method="GET">
            <button type="submit" style={styles.optionBtn}>
              📦 Compare Deliveries
            </button>
          </form>
        </div>

        <p>
          <Link to="/login" style={styles.link}>
            Log out
          </Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  body: {
    margin: 0,
    padding: 0,
    backgroundColor: '#001f3f', // Dark blue
    fontFamily: 'Arial, sans-serif',
    color: '#add8e6', // Light blue text
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  },
  container: {
    backgroundColor: '#0a2a66', // Slightly lighter dark blue
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center',
  },
  h1: {
    marginBottom: '20px',
    color: '#add8e6',
  },
  options: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    marginTop: '30px',
  },
  optionBtn: {
    padding: '15px',
    fontSize: '18px',
    backgroundColor: '#0074D9',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  link: {
    color: '#7ec8f1',
    textDecoration: 'none',
  },
};

export default Home;
