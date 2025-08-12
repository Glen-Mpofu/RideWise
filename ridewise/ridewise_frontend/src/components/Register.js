import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const userData = { username, password, email };

    try {
      // Make POST request to backend
      const response = await axios.post('http://localhost:5000/register', userData);

      if (response.status === 201) {
        // Registration successful
        alert('Registration successful!');
        window.location.href = '/login';  // Redirect to login page
      }
    } catch (error) {
      // Handle error (e.g., user already exists)
      if (error.response) {
        setErrorMessage(error.response.data.message || 'Registration failed');
      } else {
        setErrorMessage('Error: ' + error.message);
      }
    }
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h1 style={styles.h1}>Register for RideWise</h1>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div>
            <label htmlFor="username">Username:</label><br />
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
            />
          </div>

          <div>
            <label htmlFor="password">Password:</label><br />
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <div>
            <label htmlFor="email">Email:</label><br />
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />
          </div>

          {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

          <button type="submit" style={styles.button}>Register</button>
        </form>

        <p>
          Already have an account?{' '}
          <a href="/login" style={styles.link}>Log in here</a>
        </p>
      </div>
    </div>
  );
};

const styles = {
  body: {
    margin: 0,
    padding: 0,
    backgroundColor: '#001f3f', // Dark blue background
    fontFamily: 'Arial, sans-serif',
    color: '#add8e6', // Light blue text
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
  },
  container: {
    backgroundColor: '#0a2a66',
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
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '10px',
    border: 'none',
    borderRadius: '5px',
    outline: 'none',
  },
  button: {
    padding: '10px',
    backgroundColor: '#0074D9',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  link: {
    color: '#7ec8f1',
    textDecoration: 'none',
  },
};

export default Register;
