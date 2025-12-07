// detectTransportMode.js
// Utility to detect transport mode for mined products based on GPS and route context

// Haversine formula for distance between two lat/lon points
function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Main function: accepts array of GPS points and route context
// gpsData: [{lat, lon, timestamp, nearRailway, nearPort, onHighway}]
function detectTransportMode(gpsData) {
  const results = [];
  for (let i = 1; i < gpsData.length; i++) {
    const prev = gpsData[i - 1];
    const curr = gpsData[i];
    const distance = haversineDistance(+prev.lat, +prev.lon, +curr.lat, +curr.lon);
    const timeDiff = (new Date(curr.timestamp) - new Date(prev.timestamp)) / 3600000;
    const speed = distance / (timeDiff || 1); // km/h

    let mode = 'unknown';
    if (curr.nearRailway) {
      if (speed > 30) mode = 'train';
    } else if (curr.nearPort) {
      if (speed < 20) mode = 'ship';
    } else if (curr.onHighway) {
      if (speed > 40) mode = 'truck';
      else if (speed > 20) mode = 'mini truck';
    } else {
      if (speed < 7) mode = 'walking';
      else if (speed < 25) mode = 'cycling';
      else mode = 'car/bus';
    }

    results.push({ ...curr, speed: speed.toFixed(2), mode });
  }
  return results;
}

module.exports = { detectTransportMode };
