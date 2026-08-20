import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  api,
} from "../services/api";

import "../dashboard.css";

function OwnerDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] =
    useState({});

  const [sellers, setSellers] =
    useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      const statistics =
        await api(
          "/api/owner/stats"
        );

      const pending =
        await api(
          "/api/owner/sellers/pending"
        );

      setStats(statistics);

      setSellers(Array.isArray(pending) ? pending : pending.sellers || []);

    } catch (error) {
      console.error(error);
    }
  }

  async function approveSeller(id) {
    try {
      await api(
        `/api/owner/sellers/${id}/approve`,
        {
          method: "PATCH",
        }
      );

      loadDashboard();

    } catch (error) {
      alert(error.message);
    }
  }

  function logout() {
    localStorage.clear();

    navigate("/owner-login");
  }

  return (
    <div className="dashboard">

      <aside className="dashboardSidebar ownerSidebar">

        <div className="dashboardLogo">
          <span>B</span>
          BuildLocal
        </div>

        <p className="adminBadge">
          OWNER PANEL
        </p>

        <nav>

          <button className="active">
            📊 Overview
          </button>

          <button>
            🏪 Sellers
          </button>

          <button>
            👥 Customers
          </button>

          <button>
            📦 Products
          </button>

          <button>
            🛒 Orders
          </button>

          <button>
            💳 Payments
          </button>

          <button>
            📑 Quotations
          </button>

          <button>
            ⚠ Reports
          </button>

          <button>
            ⚙ Website Settings
          </button>

        </nav>

        <button
          className="logoutButton"
          onClick={logout}
        >
          Logout
        </button>

      </aside>

      <main className="dashboardMain">

        <header className="dashboardHeader">

          <div>
            <p className="smallOrange">
              BUILLOCAL ADMINISTRATION
            </p>

            <h1>
              Platform Overview
            </h1>
          </div>

          <strong>
            Owner Account
          </strong>

        </header>

        <section className="statCards">

          <div className="statCard">
            <span>
              Customers
            </span>

            <strong>
              {stats.customers || 0}
            </strong>
          </div>

          <div className="statCard">
            <span>
              Sellers
            </span>

            <strong>
              {stats.sellers || 0}
            </strong>
          </div>

          <div className="statCard">
            <span>
              Products
            </span>

            <strong>
              {stats.products || 0}
            </strong>
          </div>

          <div className="statCard">
            <span>
              Orders
            </span>

            <strong>
              {stats.orders || 0}
            </strong>
          </div>

        </section>

        <section className="dashboardPanel">

          <div className="panelHeader">

            <div>
              <h2>
                Seller Applications
              </h2>

              <p>
                Review businesses before
                allowing them onto BuildLocal.
              </p>
            </div>

          </div>

          {sellers.length === 0 ? (

            <div className="emptyDashboard">

              <span>✓</span>

              <h3>
                No applications pending
              </h3>

            </div>

          ) : (

            <div className="sellerTable">

              {sellers.map(
                (seller) => (

                <div
                  className="sellerRow"
                  key={seller._id || seller.id}
                >

                  <div>
                    <strong>
                      {
                        seller.businessName
                      }
                    </strong>

                    <span>
                      {seller.name}
                    </span>
                  </div>

                  <span>
                    {seller.city}
                  </span>

                  <span>
                    {seller.phone}
                  </span>

                  <button
                    className="approveButton"
                    onClick={() =>
                      approveSeller(
                        seller._id || seller.id
                      )
                    }
                  >
                    Approve
                  </button>

                </div>
              ))}

            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default OwnerDashboard;