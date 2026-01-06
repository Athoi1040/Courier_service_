import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css"; // Add this import
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import BookParcel from "./Pages/customer/BookParcel";
import MyParcels from "./Pages/customer/MyParcels";
import TrackParcel from "./Pages/customer/TrackParcel";

const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user");
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/customer/book"
          element={
            <ProtectedRoute>
              <BookParcel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/parcels"
          element={
            <ProtectedRoute>
              <MyParcels />
            </ProtectedRoute>
          }
        />
        <Route
          path="/customer/track"
          element={
            <ProtectedRoute>
              <TrackParcel />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
