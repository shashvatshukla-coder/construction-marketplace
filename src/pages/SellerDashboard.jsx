import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";
import "../dashboard.css";

function SellerDashboard() {
  const navigate = useNavigate();

  const [profile, setProfile] =
    useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const data = await api(
        "/api/seller/profile"
      );

      setProfile(data);
    } catch (error) {
      console.error(error);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/seller-login");
  }

  return (
    <div className="dashboard">

      <aside className="dashboardSidebar">

        <div className="dashboardLogo">
          <span>B</span>
          BuildLocal
        </div>

        <nav>
          <button className="active">
            📊 Dashboard
          </button>

          <button>
            📦 Products
          </button>

          <button>
            🛒 Orders
          </button>

          <button>
            📑 Quote Requests
          </button>

          <button>
            🏗 Inventory
          </button>

          <button>
            🚚 Delivery
          </button>

          <button>
            ⭐ Reviews
          </button>

          <button>
            🏪 Business Profile
          </button>
        </nav>

        <button
          onClick={logout}
          className="logoutButton"
        >
          Logout
        </button>

      </aside>

      <main className="dashboardMain">

        <header className="dashboardHeader">

          <div>
            <p className="smallOrange">
              SELLER CENTER
            </p>

            <h1>
              Seller Dashboard
            </h1>
          </div>

          <div className="sellerAccount">
            👤
            <div>
              <strong>
                {profile?.businessName ||
                  "Business"}
              </strong>

              <small>
                Verified Seller
              </small>
            </div>
          </div>

        </header>

        <section className="statCards">

          <div className="statCard">
            <span>Today's Sales</span>
            <strong>₹0</strong>
            <small>
              Your revenue today
            </small>
          </div>

          <div className="statCard">
            <span>Orders</span>
            <strong>0</strong>
            <small>
              Pending orders
            </small>
          </div>

          <div className="statCard">
            <span>Products</span>
            <strong>0</strong>
            <small>
              Active products
            </small>
          </div>

          <div className="statCard">
            <span>Quote Requests</span>
            <strong>0</strong>
            <small>
              New opportunities
            </small>
          </div>

        </section>

        <section className="dashboardPanel">

          <div className="panelHeader">

            <div>
              <h2>
                Product Management
              </h2>

              <p>
                Manage products available in
                your local store.
              </p>
            </div>

            <button className="orangeButton">
              + Add Product
            </button>

          </div>

          <div className="emptyDashboard">

            <span>📦</span>

            <h3>
              No products added yet
            </h3>

            <p>
              Start selling by adding your
              first construction product.
            </p>

            <button className="orangeButton">
              Add First Product
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default SellerDashboard;