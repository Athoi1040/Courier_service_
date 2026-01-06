import { useState } from "react";
import "./TrackParcel.css";

const TrackParcel = () => {
  const [trackingId, setTrackingId] = useState("");
  const [status, setStatus] = useState("");
  const [trackingHistory] = useState([
    { date: "2024-01-15 10:30 AM", event: "Parcel picked up", location: "Dhaka Warehouse", current: false },
    { date: "2024-01-16 02:15 PM", event: "In transit to sorting facility", location: "Dhaka Central Hub", current: false },
    { date: "2024-01-17 09:00 AM", event: "Arrived at destination city", location: "Chittagong Sorting Center", current: true },
    { date: "2024-01-18 11:00 AM", event: "Out for delivery", location: "Chittagong Local Office", current: false },
  ]);

  const handleTrack = () => {
    if (trackingId.trim()) {
      console.log('TrackParcel track requested:', trackingId);
      setStatus("In Transit - Estimated delivery: Tomorrow, 2:00 PM");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleTrack();
    }
  };

  return (
    <div className="track-parcel-container">
      <h2>Track Your Parcel</h2>

      <div className="track-search-form">
        <div className="search-input-group">
          <label htmlFor="trackingId">Enter Tracking Number</label>
          <input
            id="trackingId"
            className="track-input"
            type="text"
            placeholder="e.g., TRK-123456789"
            value={trackingId}
            onChange={e => setTrackingId(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        <button 
          className="track-button"
          onClick={handleTrack}
          disabled={!trackingId.trim()}
        >
          Track Parcel
        </button>
      </div>

      {status && (
        <div className="tracking-status-container">
          <div className="tracking-id-display">
            <h3>Tracking Number</h3>
            <div className="tracking-id-value">{trackingId || "TRK-123456789"}</div>
          </div>

          <div className="status-display">
            <div className="status-badge">In Transit</div>
            <div className="status-message">{status}</div>
          </div>

          <div className="map-container">
            <div className="map-header">Live Tracking Map</div>
            <div className="map-placeholder">
              <div className="map-placeholder-content">
                <div className="map-icon">📍</div>
                <div className="map-placeholder-text">Live Tracking Map</div>
                <div className="map-subtext">Real-time location updates enabled</div>
              </div>
            </div>
          </div>

          <div className="timeline-section">
            <h4>Tracking History</h4>
            <div className="timeline">
              {trackingHistory.map((item, index) => (
                <div key={index} className={`timeline-item ${item.current ? 'current' : ''}`}>
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-event">{item.event}</div>
                  <div className="timeline-location">{item.location}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackParcel;