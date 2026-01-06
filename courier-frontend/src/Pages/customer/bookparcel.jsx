import "./BookParcel.css";

const BookParcel = () => {
  return (
    <div className="book-parcel-container">
      <h2 className="page-title">Book a New Parcel</h2>
      
      <form>
        <h3 className="section-title">Sender Details</h3>
        <div className="form-row">
          <div className="form-col">
            <label>Sender Name</label>
            <input type="text" placeholder="Your Name" />
          </div>
          <div className="form-col">
            <label>Phone Number</label>
            <input type="tel" placeholder="Your Phone" />
          </div>
        </div>
        <div className="form-col">
          <label>Pickup Address</label>
          <input type="text" placeholder="Full Address" />
        </div>

        <h3 className="section-title">Receiver Details</h3>
        <div className="form-row">
          <div className="form-col">
            <label>Receiver Name</label>
            <input type="text" placeholder="Receiver Name" />
          </div>
          <div className="form-col">
            <label>Phone Number</label>
            <input type="tel" placeholder="Receiver Phone" />
          </div>
        </div>
        <div className="form-col">
          <label>Delivery Address</label>
          <input type="text" placeholder="Full Address" />
        </div>

        <h3 className="section-title">Parcel Details</h3>
        <div className="form-row">
          <div className="form-col">
            <label>Weight (kg)</label>
            <input type="number" placeholder="0.0" />
          </div>
          <div className="form-col">
            <label>Parcel Type</label>
            <select>
              <option>Standard</option>
              <option>Express</option>
              <option>Fragile</option>
            </select>
          </div>
        </div>

        <button type="submit" className="track-button" style={{ width: '100%', marginTop: '30px' }}>Book Parcel</button>
      </form>
    </div>
  );
};

export default BookParcel;