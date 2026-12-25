import "./style.css";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../App";

// Login Translations

const translations = {
  en: {
    welcome: "Welcome Back",
    description: "Sign in to explore your favourite movies.",
    email: "Email address",
    emailPlaceholder: "Enter your email",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    rememberMe: "Remember me",
    signIn: "Sign In",
    newUser: "New to Movies Land?",
    signUp: "Sign up now",
    developedBy: "Developed by Ahmed Kamal",

    // Validation Messages

    required: "This field is required",
    invalidEmail: "Please enter a valid email",
    weakPassword:
      "Password must contain at least 8 characters, including uppercase, lowercase, number and special character.",
  },

  ar: {
    welcome: "مرحباً بعودتك",
    description: "سجل دخولك لاستكشاف أفلامك المفضلة.",
    email: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    password: "كلمة المرور",
    passwordPlaceholder: "أدخل كلمة المرور",
    rememberMe: "تذكرني",
    signIn: "تسجيل الدخول",
    newUser: "ليس لديك حساب في Movies Land؟",
    signUp: "أنشئ حساباً الآن",
    developedBy: "تم التطوير بواسطة أحمد كمال",

    // Validation Messages

    required: "هذا الحقل مطلوب",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح",
    weakPassword:
      "يجب أن تحتوي كلمة المرور على 8 أحرف على الأقل، وتشمل حرفاً كبيراً وحرفاً صغيراً ورقماً ورمزاً خاصاً.",
  },
};

function Login() {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";

  const t = translations[language] || translations.en;

  // User Data

  const [userData, setUserData] = useState({
    email: "",
    password: "",
  });

  // Validation Errors

  const [errors, setErrors] = useState({
    emailErr: null,
    passwordErr: null,
  });

  // Remember Me

  const [rememberMe, setRememberMe] = useState(false);

  // Email Validation

  const validateEmail = (email) => {
    if (!email.trim()) {
      return "required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return "invalidEmail";
    }

    return null;
  };

  // Password Validation

  const validatePassword = (password) => {
    if (!password) {
      return "required";
    }

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/.test(
        password
      )
    ) {
      return "weakPassword";
    }

    return null;
  };

  // Handle Input Changes

  const changeData = (event) => {
    const { name, value } = event.target;

    setUserData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "email") {
      setErrors((prev) => ({
        ...prev,
        emailErr: validateEmail(value),
      }));
    }

    if (name === "password") {
      setErrors((prev) => ({
        ...prev,
        passwordErr: validatePassword(value),
      }));
    }
  };

  // Handle Form Submission

  const submitUserDataForm = (event) => {
    event.preventDefault();

    const emailErr = validateEmail(userData.email);
    const passwordErr = validatePassword(userData.password);

    setErrors({
      emailErr,
      passwordErr,
    });

    if (emailErr || passwordErr) {
      return;
    }

    // Authentication API logic goes here.
  };

  // Form Validation State

  const isFormInvalid =
    !!errors.emailErr ||
    !!errors.passwordErr ||
    !userData.email.trim() ||
    !userData.password;

  return (
    <div
      className="movies-login-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <Container id="movies-login-container" fluid>
        <Form
          onSubmit={submitUserDataForm}
          id="movies-login-form"
          noValidate
        >

          {/* Brand */}

          <div className="login-brand" dir="ltr">
            MOVIES <span>LAND</span>
          </div>

          {/* Login Heading */}

          <div className="login-heading">
            <h1>{t.welcome}</h1>
            <p>{t.description}</p>
          </div>

          {/* Email Field */}

          <Form.Group
            className="login-field"
            controlId="movies-login-email"
          >
            <Form.Label>
              {t.email}
            </Form.Label>

            <Form.Control
              type="email"
              size="lg"
              value={userData.email}
              onChange={changeData}
              name="email"
              placeholder={t.emailPlaceholder}
              autoComplete="username"
              isInvalid={!!errors.emailErr}
              dir={userData.email ? "ltr" : isArabic ? "rtl" : "ltr"}
              required
            />

            <Form.Control.Feedback type="invalid">
              {errors.emailErr && t[errors.emailErr]}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Password Field */}

          <Form.Group
            className="login-field"
            controlId="movies-login-password"
          >
            <Form.Label>
              {t.password}
            </Form.Label>

            <Form.Control
              type="password"
              size="lg"
              value={userData.password}
              onChange={changeData}
              name="password"
              placeholder={t.passwordPlaceholder}
              autoComplete="current-password"
              isInvalid={!!errors.passwordErr}
              dir={userData.password ? "ltr" : isArabic ? "rtl" : "ltr"}
              required
            />

            <Form.Control.Feedback type="invalid">
              {errors.passwordErr && t[errors.passwordErr]}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Remember Me */}

          <Form.Group
            className="login-options"
            controlId="movies-login-remember"
          >
            <Form.Check
              type="checkbox"
              label={t.rememberMe}
              checked={rememberMe}
              onChange={(event) =>
                setRememberMe(event.target.checked)
              }
            />
          </Form.Group>

          {/* Sign In Button */}

          <div className="d-grid">
            <Button
              type="submit"
              disabled={isFormInvalid}
              className="movies-login-button"
              size="lg"
            >
              {t.signIn}
            </Button>
          </div>

          {/* Register Link */}

          <div className="login-register">
            {t.newUser}{" "}
            <Link to="/Register">
              {t.signUp}
            </Link>
          </div>

          {/* Footer */}

          <div className="login-footer">
            <span dir="ltr">
              © {new Date().getFullYear()} Movies Land
            </span>

            <br />

            {t.developedBy}
          </div>

        </Form>
      </Container>
    </div>
  );
}

export default Login;
