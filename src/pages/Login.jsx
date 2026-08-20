import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";
import "../dashboard.css";

function Login({
  expectedRole = "customer",
  title = "Login",
  allowRegister = false,
}) {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]:
        event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      // Customer registration
      if (
        mode === "register" &&
        expectedRole === "customer"
      ) {
        await api(
          "/api/auth/register/customer",
          {
            method: "POST",
            body: JSON.stringify(form),
          }
        );

        setMessage(
          "Account created. You can login now."
        );

        setMode("login");
        setLoading(false);

        return;
      }

      // Login
      const data = await api(
        "/api/auth/login",
        {
          method: "POST",

          body: JSON.stringify({
            email: form.email,
            password: form.password,
          }),
        }
      );

      if (
        data.user.role !== expectedRole
      ) {
        throw new Error(
          `This is a ${data.user.role} account. Please use the correct login page.`
        );
      }

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      if (
        data.user.role === "customer"
      ) {
        navigate("/customer");
      }

      if (data.user.role === "seller") {
        navigate("/seller");
      }

      if (data.user.role === "owner") {
        navigate("/owner");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="authPage">

      <div className="authLeft">

        <Link to="/" className="authLogo">
          <span>B</span>
          BuildLocal
        </Link>

        <div>
          <p className="authTag">
            BUILDLOCAL MARKETPLACE
          </p>

          <h1>
            Build smarter.
            <br />
            Buy locally.
          </h1>

          <p>
            Connect directly with trusted
            construction businesses and
            suppliers near your project.
          </p>
        </div>

      </div>

      <div className="authRight">

        <div className="authCard">

          <p className="smallOrange">
            BUILLOCAL ACCOUNT
          </p>

          <h2>
            {mode === "register"
              ? "Create Customer Account"
              : title}
          </h2>

          <p className="authDescription">
            {expectedRole === "customer" &&
              "Buy materials and manage your construction orders."}

            {expectedRole === "seller" &&
              "Manage your business, inventory and orders."}

            {expectedRole === "owner" &&
              "Platform administration access."}
          </p>

          <form
            onSubmit={handleSubmit}
          >

            {mode === "register" && (
              <label>
                Full Name

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </label>
            )}

            <label>
              Email Address

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="name@example.com"
                required
              />
            </label>

            <label>
              Password

              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
                required
                minLength="6"
              />
            </label>

            {message && (
              <div className="authMessage">
                {message}
              </div>
            )}

            <button
              className="authSubmit"
              disabled={loading}
            >
              {loading
                ? "Please wait..."
                : mode === "register"
                ? "Create Account"
                : "Login"}
            </button>

          </form>

          {allowRegister && (
            <button
              className="switchAuth"
              onClick={() =>
                setMode(
                  mode === "login"
                    ? "register"
                    : "login"
                )
              }
            >
              {mode === "login"
                ? "New customer? Create account"
                : "Already have an account? Login"}
            </button>
          )}

          {expectedRole ===
            "customer" && (
            <div className="sellerPrompt">

              <span>
                Own a construction business?
              </span>

              <Link to="/become-seller">
                Become a Seller →
              </Link>

            </div>
          )}

          {expectedRole ===
            "seller" && (
            <div className="sellerPrompt">

              <span>
                Don't have a seller account?
              </span>

              <Link to="/become-seller">
                Register Business →
              </Link>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

export default Login;