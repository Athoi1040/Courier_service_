import "./MyParcels.css";

const dummyParcels = [
  { id: "TRK123", date: "2024-01-15", recipient: "John Doe", status: "In Transit" },
  { id: "TRK456", date: "2024-01-10", recipient: "Jane Smith", status: "Delivered" },
  { id: "TRK789", date: "2024-01-18", recipient: "Mike Ross", status: "Pending" }
];

const getStatusClass = (status) => {
  switch(status) {
    case "In Transit": return "status-transit";
    case "Delivered": return "status-delivered";
    default: return "status-pending";
  }
};

const MyParcels = () => {
  return (
    <div className="parcels-container">
      <h2 className="parcels-header">My Parcels</h2>

      <table className="parcels-table">
        <thead>
          <tr>
            <th>Tracking ID</th>
            <th>Date</th>
            <th>Recipient</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {dummyParcels.map(p => (
            <tr key={p.id}>
              <td><strong>{p.id}</strong></td>
              <td>{p.date}</td>
              <td>{p.recipient}</td>
              <td>
                <span className={`status-badge-table ${getStatusClass(p.status)}`}>
                  {p.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyParcels;
