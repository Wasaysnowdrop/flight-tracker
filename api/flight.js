const http = require('http');

module.exports = (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const flight = req.query.flight;

  if (!flight) {
    res.status(400).json({ error: { message: 'Flight number is required' } });
    return;
  }

  // Tumhara API key (Vercel Environment Variable se aayega)
  const API_KEY = process.env.AVIATION_API_KEY;

  const url = `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${flight.toUpperCase()}`;

  http.get(url, (apiRes) => {
    let data = '';
    apiRes.on('data', (chunk) => { data += chunk; });
    apiRes.on('end', () => {
      try {
        const json = JSON.parse(data);
        res.status(200).json(json);
      } catch (e) {
        res.status(500).json({ error: { message: 'Failed to parse API response' } });
      }
    });
  }).on('error', (err) => {
    res.status(500).json({ error: { message: 'API request failed: ' + err.message } });
  });
};
