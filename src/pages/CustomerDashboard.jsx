import { useNavigate } from "react-router-dom";
import "../dashboard.css";

function CustomerDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  function logout() {
    localStorage.clear();
    navigate("/");
  }

  return (
    <div className="simpleDashboard">

      <header>
        <div>
          <span className="dashboardLogo">
            <span>B</span>
            BuildLocal
          </span>
        </div>

        <button onClick={logout}>
          Logout
        </button>
      </header>

      <main>

        <p className="smallOrange">
          CUSTOMER ACCOUNT
        </p>

        <h1>
          Hello, {user?.name}
        </h1>

        <p>
          Manage your construction purchases,
          projects and quotations.
        </p>

        <div className="customerCards">

          <div>
            <span>📦</span>
            <h3>My Orders</h3>
            <p>Track construction material orders.</p>
          </div>

          <div>
            <span>❤️</span>
            <h3>Saved Products</h3>
            <p>View products you saved.</p>
          </div>

          <div>
            <span>📑</span>
            <h3>My Quotations</h3>
            <p>Compare supplier quotations.</p>
          </div>

          <div>
            <span>📍</span>
            <h3>Addresses</h3>
            <p>Manage project locations.</p>
          </div>

        </div>

        <button
          className="orangeButton"
          onClick={() => navigate("/")}
        >
          Explore Marketplace
        </button>

      </main>

    </div>
  );
}

export default CustomerDashboard;