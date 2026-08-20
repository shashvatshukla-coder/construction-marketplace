import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import BecomeSeller from "./pages/BecomeSeller";
import CustomerDashboard from "./pages/CustomerDashboard";
import SellerDashboard from "./pages/SellerDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* CUSTOMER LOGIN */}
        <Route
          path="/login"
          element={
            <Login
              expectedRole="customer"
              title="Customer Login"
              allowRegister={true}
            />
          }
        />

        {/* CUSTOMER DASHBOARD */}
        <Route
          path="/customer"
          element={<CustomerDashboard />}
        />

        {/* BECOME SELLER */}
        <Route
          path="/become-seller"
          element={<BecomeSeller />}
        />

        {/* SELLER LOGIN */}
        <Route
          path="/seller-login"
          element={
            <Login
              expectedRole="seller"
              title="Seller Login"
              allowRegister={false}
            />
          }
        />

        {/* SELLER DASHBOARD */}
        <Route
          path="/seller"
          element={<SellerDashboard />}
        />

        {/* OWNER LOGIN */}
        <Route
          path="/owner-login"
          element={
            <Login
              expectedRole="owner"
              title="Owner Login"
              allowRegister={false}
            />
          }
        />

        {/* OWNER DASHBOARD */}
        <Route
          path="/owner"
          element={<OwnerDashboard />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;