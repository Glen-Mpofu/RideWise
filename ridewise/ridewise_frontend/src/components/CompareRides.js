import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CompareRides = () => {
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      pickup: pickup,
      destination: destination,
    };

    try {
      const response = await fetch('http://localhost:5000/compare-rides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      setResults(data);
      setError('');
    } catch (error) {
      console.error('Error fetching ride comparison:', error);
      setError('Failed to fetch ride comparison. ' + error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          padding: 0;
          background-color: #001f3f;
          font-family: Arial, sans-serif;
          color: #add8e6;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
        .container {
          background-color: #0a2a66;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
          width: 100%;
          max-width: 500px;
          text-align: center;
        }
        h1 {
          margin-bottom: 20px;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        input {
          padding: 10px;
          border: none;
          border-radius: 5px;
        }
        button {
          padding: 10px;
          background-color: #0074d9;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
        button:hover {
          background-color: #005fa3;
        }
        .back {
          margin-top: 20px;
        }
        a {
          color: #7ec8f1;
          text-decoration: none;
        }
        a:hover {
          text-decoration: underline;
        }
        .results {
          margin-top: 20px;
          text-align: left;
        }
        .results h2 {
          font-size: 18px;
          margin-bottom: 10px;
        }
        .results p {
          margin: 5px 0;
        }
        .loading, .error {
          margin-top: 10px;
          color: #ff0000;
        }
      `}</style>

      <div className="container">
        <h1>Compare Ride Prices</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Pickup Location"
            value={pickup}
            onChange={(e) => setPickup(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
          />
          <button type="submit">Find Best Ride</button>
        </form>

        {loading && <p className="loading">Loading...</p>}

        {error && <p className="error">{error}</p>}

        {results && (
          <div className="results">
            <h2>Comparison Results:</h2>
            <p><strong>Distance:</strong> {results.distance_km} km</p>
            <p><strong>Duration:</strong> {results.duration_min} min</p>
            <p><strong><Link to="https://www.uber.com/za/en/">UberX:</Link></strong> {results.uber}</p>
            <p><strong><Link to="https://bolt.eu/en-za/">Bolt:</Link></strong> {results.bolt}</p>
            <p><strong><Link to="https://www.lyft.com/rider">Lyft:</Link></strong> {results.lyft}</p>
            <p>Cheapest: <strong>{results.cheapest.provider} - {results.cheapest.quote}</strong></p>

          </div>
        )}

        <div className="back">
          <Link to="/home">← Back to Home</Link>
        </div>
      </div>
    </>
  );
};

export default CompareRides;
