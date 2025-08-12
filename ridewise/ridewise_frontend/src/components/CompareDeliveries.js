import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CompareDeliveries = () => {
  const [sendingFrom, setSendingFrom] = useState('');
  const [sendingTo, setSendingTo] = useState('');
  const [postcode, setPostcode] = useState('');
  const [weight, setWeight] = useState('');
  const [length, setLength] = useState('');
  const [height, setHeight] = useState('');
  const [width, setWidth] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading
    setResults(null); // Clear previous results

    const payload = {
      sendingFrom,
      sendingTo,
      postcode,
      weight,
      length,
      height,
      width,
    };

    try {
      const response = await fetch('http://localhost:5000/get-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Error fetching quote:', error);
      alert('Failed to get quote');
    } finally {
      setLoading(false); // End loading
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
        .loading {
          margin-top: 20px;
          color: #ff4c4c; /* Red loading text */
          font-weight: bold;
        }
      `}</style>

      <div className="container">
        <h1>Compare Delivery Services</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Pickup Location" value={sendingFrom} onChange={(e) => setSendingFrom(e.target.value)} required />
          <input type="text" placeholder="Drop-off Location" value={sendingTo} onChange={(e) => setSendingTo(e.target.value)} required />
          <input type="text" placeholder="Postcode (e.g., 8001)" value={postcode} onChange={(e) => setPostcode(e.target.value)} required />
          <input type="number" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} required />
          <input type="number" placeholder="Length (cm)" value={length} onChange={(e) => setLength(e.target.value)} required />
          <input type="number" placeholder="Height (cm)" value={height} onChange={(e) => setHeight(e.target.value)} required />
          <input type="number" placeholder="Width (cm)" value={width} onChange={(e) => setWidth(e.target.value)} required />
          <button type="submit">Get Delivery Quote</button>
        </form>

        {loading && <div className="loading">Fetching quotes...</div>}

        {results && !loading && (
          <div className="results">
            <h2>Quotes:</h2>
            <p><strong><Link to="https://www.fastway.co.za/">Fastway:</Link></strong> {results.fastway}</p>
            <p><strong><Link to="https://www.postnet.co.za/">PostNet:</Link></strong> {results.postnet}</p>
            <p><strong><Link to="https://www.takealot.com/help-centre/delivery/about-delivery-options-time-frames?srsltid=AfmBOornwHJlkmpnCsuc0A0z_4cxDDRD7Hffljnl2279RfVR4kLPo8hN">Takealot:</Link></strong> {results.takealot}</p>
            <p><strong>Cheapest:</strong> {results.cheapest?.provider || 'Unavailable'} ({results.cheapest?.quote || '-'})</p>

          </div>
        )}

        <div className="back">
          <Link to="/home">← Back to Home</Link>
        </div>
      </div>
    </>
  );
};

export default CompareDeliveries;
