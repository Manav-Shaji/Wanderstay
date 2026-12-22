import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const EMPTY_VALUES = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function AccountPage({ mode, onLogin, onRegister }) {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [formMessage, setFormMessage] = useState("");
  const isRegisterPage = mode === "register";
  const location = useLocation();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const email = values.email.trim().toLowerCase();
    const nextErrors = {};

    if (isRegisterPage && !values.fullName.trim()) {
      nextErrors.fullName = "Enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (
      !values.password ||
      (isRegisterPage && values.password.length < 6)
    ) {
      nextErrors.password = isRegisterPage
        ? "Use at least 6 characters."
        : "Enter your password.";
    }
    if (isRegisterPage && values.password !== values.confirmPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    setFormMessage("");
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const result = isRegisterPage
      ? onRegister({
          fullName: values.fullName.trim(),
          email,
          password: values.password,
        })
      : onLogin({ email, password: values.password });

    if (!result.success) {
      setFormMessage(result.message);
      return;
    }

    if (isRegisterPage) {
      navigate("/login", { state: { registrationComplete: true } });
      return;
    }

    navigate(location.state?.from?.pathname || "/dashboard", {
      replace: true,
    });
  };

  return (
    <main className="account-page section-container">
      <section className="account-panel">
        <p className="eyebrow">{isRegisterPage ? "Create an account" : "Welcome back"}</p>
        <h1>{isRegisterPage ? "Register" : "Log in"}</h1>
        {location.state?.registrationComplete && (
          <p className="form-message" role="status">
            Registration complete. You can now log in.
          </p>
        )}
        {formMessage && (
          <p className="field-error" role="alert">
            {formMessage}
          </p>
        )}
        <form className="account-form" onSubmit={handleSubmit} noValidate>
          {isRegisterPage && (
            <div className="form-field">
              <label htmlFor="account-name">Full name</label>
              <input
                id="account-name"
                name="fullName"
                autoComplete="name"
                value={values.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? "account-name-error" : undefined}
              />
              {errors.fullName && (
                <p id="account-name-error" className="field-error" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>
          )}
          <div className="form-field">
            <label htmlFor="account-email">Email</label>
            <input
              id="account-email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "account-email-error" : undefined}
            />
            {errors.email && (
              <p id="account-email-error" className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="account-password">Password</label>
            <input
              id="account-password"
              name="password"
              type="password"
              autoComplete={isRegisterPage ? "new-password" : "current-password"}
              value={values.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "account-password-error" : undefined}
            />
            {errors.password && (
              <p id="account-password-error" className="field-error" role="alert">
                {errors.password}
              </p>
            )}
          </div>
          {isRegisterPage && (
            <div className="form-field">
              <label htmlFor="account-confirm-password">Confirm password</label>
              <input
                id="account-confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={values.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword ? "account-confirm-password-error" : undefined
                }
              />
              {errors.confirmPassword && (
                <p
                  id="account-confirm-password-error"
                  className="field-error"
                  role="alert"
                >
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          )}
          <button className="button button-primary" type="submit">
            {isRegisterPage ? "Create account" : "Log in"}
          </button>
        </form>
        <p className="account-switch">
          {isRegisterPage ? "Already have an account?" : "New to Wanderstay?"}{" "}
          <Link to={isRegisterPage ? "/login" : "/register"}>
            {isRegisterPage ? "Log in" : "Register"}
          </Link>
        </p>
      </section>
    </main>
  );
}

export default AccountPage;
