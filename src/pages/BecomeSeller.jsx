import { useState } from "react";
import {
  Link,
  useNavigate,
} from "react-router-dom";
import { api } from "../services/api";
import "../dashboard.css";

function BecomeSeller() {
  const navigate = useNavigate();

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
      businessName: "",
      phone: "",
      gstNumber: "",
      address: "",
      city: "",
      pincode: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]:
        event.target.value,
    });
  }

  async function submitSeller(event) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      await api(
        "/api/auth/register/seller",
        {
          method: "POST",
          body: JSON.stringify(form),
        }
      );

      setMessage(
        "Application submitted successfully. Your business is waiting for owner verification."
      );

      setTimeout(() => {
        navigate("/seller-login");
      }, 2500);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="sellerRegisterPage">

      <div className="sellerRegisterHeader">

        <Link to="/" className="authLogo">
          <span>B</span>
          BuildLocal
        </Link>

        <div>
          Already registered?

          <Link to="/seller-login">
            Seller Login
          </Link>
        </div>

      </div>

      <div className="sellerRegistration">

        <div className="sellerIntro">

          <p className="smallOrange">
            BUILDLOCAL FOR BUSINESS
          </p>

          <h1>
            Grow your construction
            business locally.
          </h1>

          <p>
            Sell directly to contractors,
            builders, homeowners and
            businesses around your area.
          </p>

          <div className="benefit">
            <span>01</span>
            <div>
              <strong>
                Create your digital store
              </strong>
              <p>
                Upload construction products
                and local pricing.
              </p>
            </div>
          </div>

          <div className="benefit">
            <span>02</span>
            <div>
              <strong>
                Receive local orders
              </strong>
              <p>
                Reach customers near your
                business.
              </p>
            </div>
          </div>

          <div className="benefit">
            <span>03</span>
            <div>
              <strong>
                Respond to bulk quotations
              </strong>
              <p>
                Bid on large construction
                projects.
              </p>
            </div>
          </div>

        </div>

        <form
          className="sellerForm"
          onSubmit={submitSeller}
        >

          <h2>
            Register your business
          </h2>

          <p>
            Seller accounts require approval
            before going live.
          </p>

          <div className="formGrid">

            <label>
              Owner Name

              <input
                name="name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </label>

            <label>
              Business Name

              <input
                name="businessName"
                required
                value={form.businessName}
                onChange={handleChange}
              />
            </label>

            <label>
              Email

              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </label>

            <label>
              Phone

              <input
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
              />
            </label>

            <label>
              GST Number
              <small>Optional initially</small>

              <input
                name="gstNumber"
                value={form.gstNumber}
                onChange={handleChange}
              />
            </label>

            <label>
              PIN Code

              <input
                name="pincode"
                required
                value={form.pincode}
                onChange={handleChange}
                maxLength="6"
              />
            </label>

          </div>

          <label>
            Business Address

            <input
              name="address"
              required
              value={form.address}
              onChange={handleChange}
            />
          </label>

          <label>
            City

            <input
              name="city"
              required
              value={form.city}
              onChange={handleChange}
            />
          </label>

          <label>
            Create Password

            <input
              type="password"
              name="password"
              required
              minLength="6"
              value={form.password}
              onChange={handleChange}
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
              ? "Submitting..."
              : "Submit Seller Application"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default BecomeSeller;