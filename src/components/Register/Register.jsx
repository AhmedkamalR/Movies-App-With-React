import "./style.css";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../App";

// Register Translations

const translations = {
  en: {
    heading: "Create Your Account",
    description:
      "Join Movies Land and discover your favourite movies.",

    fullName: "Full name",
    namePlaceholder: "Enter your full name",

    email: "Email address",
    emailPlaceholder: "Enter your email",

    username: "Username",
    usernamePlaceholder: "Choose a username",

    password: "Password",
    passwordPlaceholder: "Create a password",

    confirmPassword: "Confirm password",
    confirmPasswordPlaceholder: "Confirm your password",

    passwordHint:
      "At least 8 characters, including uppercase, lowercase, a number and a special character.",

    createAccount: "Create Account",
    alreadyHaveAccount: "Already have an account?",
    signIn: "Sign in now",
    developedBy: "Developed by Ahmed Kamal",

    // Validation Messages

    required: "This field is required",
    minNameLength: "Name must contain at least 3 characters",
    invalidEmail: "Please enter a valid email",
    usernameSpaces: "Username shouldn't contain spaces",
    weakPassword: "Password does not meet the requirements",
    passwordsMismatch: "Passwords do not match",
  },

  ar: {
    heading: "أنشئ حسابك",
    description:
      "انضم إلى Movies Land واكتشف أفلامك المفضلة.",

    fullName: "الاسم الكامل",
    namePlaceholder: "أدخل اسمك الكامل",

    email: "البريد الإلكتروني",
    emailPlaceholder: "أدخل بريدك الإلكتروني",

    username: "اسم المستخدم",
    usernamePlaceholder: "اختر اسم المستخدم",

    password: "كلمة المرور",
    passwordPlaceholder: "أنشئ كلمة مرور",

    confirmPassword: "تأكيد كلمة المرور",
    confirmPasswordPlaceholder: "أعد إدخال كلمة المرور",

    passwordHint:
      "8 أحرف على الأقل، تشمل حرفاً كبيراً وحرفاً صغيراً باللغة الإنجليزية ورقماً ورمزاً خاصاً.",

    createAccount: "إنشاء حساب",
    alreadyHaveAccount: "لديك حساب بالفعل؟",
    signIn: "سجل دخولك الآن",
    developedBy: "تم التطوير بواسطة أحمد كمال",

    // Validation Messages

    required: "هذا الحقل مطلوب",
    minNameLength: "يجب ألا يقل الاسم عن 3 أحرف",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح",
    usernameSpaces: "يجب ألا يحتوي اسم المستخدم على مسافات",
    weakPassword: "كلمة المرور لا تستوفي الشروط المطلوبة",
    passwordsMismatch: "كلمتا المرور غير متطابقتين",
  },
};

function Register() {
  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";

  const t = translations[language] || translations.en;

  // User Form Data

  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  // Validation Errors

  const [userFormErrs, setUserFormErrs] = useState({
    nameErr: null,
    emailErr: null,
    usernameErr: null,
    passwordErr: null,
    confirmPasswordErr: null,
  });

  // Field Validation

  const validateField = (name, value, form) => {
    if (!value.trim()) {
      return "required";
    }

    switch (name) {
      case "name":
        return value.trim().length < 3
          ? "minNameLength"
          : null;

      case "email":
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? "invalidEmail"
          : null;

      case "username":
        return /\s/.test(value)
          ? "usernameSpaces"
          : null;

      case "password":
        return !/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9]).{8,}$/.test(
          value
        )
          ? "weakPassword"
          : null;

      case "confirmPassword":
        return value !== form.password
          ? "passwordsMismatch"
          : null;

      default:
        return null;
    }
  };

  // Handle Form Changes

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    const updatedForm = {
      ...userForm,
      [name]: value,
    };

    setUserForm(updatedForm);

    setUserFormErrs((previousErrors) => {
      const updatedErrors = {
        ...previousErrors,

        [`${name}Err`]: validateField(
          name,
          value,
          updatedForm
        ),
      };

      // Revalidate Confirm Password

      if (
        name === "password" &&
        updatedForm.confirmPassword
      ) {
        updatedErrors.confirmPasswordErr =
          validateField(
            "confirmPassword",
            updatedForm.confirmPassword,
            updatedForm
          );
      }

      return updatedErrors;
    });
  };

  // Handle Form Submission

  const handleSubmitForm = (event) => {
    event.preventDefault();

    const validationErrors = {};

    Object.keys(userForm).forEach((field) => {
      validationErrors[`${field}Err`] =
        validateField(
          field,
          userForm[field],
          userForm
        );
    });

    setUserFormErrs(validationErrors);

    const hasErrors = Object.values(
      validationErrors
    ).some(Boolean);

    if (hasErrors) {
      return;
    }

    // Registration API logic goes here.
  };

  // Form Validation State

  const isFormInvalid = Object.keys(userForm).some(
    (field) =>
      !!validateField(
        field,
        userForm[field],
        userForm
      )
  );

  // Input Direction

  const getInputDirection = (value) => {
    return value
      ? "ltr"
      : isArabic
        ? "rtl"
        : "ltr";
  };

  return (
    <div
      className="movies-register-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <Container
        id="movies-register-container"
        fluid
      >
        <Form
          id="movies-register-form"
          onSubmit={handleSubmitForm}
          noValidate
        >

          {/* Brand */}

          <div className="register-brand" dir="ltr">
            MOVIES <span>LAND</span>
          </div>

          {/* Register Heading */}

          <div className="register-heading">
            <h1>{t.heading}</h1>
            <p>{t.description}</p>
          </div>

          {/* Full Name */}

          <Form.Group
            className="register-field"
            controlId="movies-register-name"
          >
            <Form.Label>
              {t.fullName}
            </Form.Label>

            <Form.Control
              type="text"
              name="name"
              size="lg"
              value={userForm.name}
              onChange={handleFormChange}
              placeholder={t.namePlaceholder}
              autoComplete="name"
              isInvalid={!!userFormErrs.nameErr}
              dir="auto"
              required
            />

            <Form.Control.Feedback type="invalid">
              {userFormErrs.nameErr &&
                t[userFormErrs.nameErr]}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Email Address */}

          <Form.Group
            className="register-field"
            controlId="movies-register-email"
          >
            <Form.Label>
              {t.email}
            </Form.Label>

            <Form.Control
              type="email"
              name="email"
              size="lg"
              value={userForm.email}
              onChange={handleFormChange}
              placeholder={t.emailPlaceholder}
              autoComplete="email"
              isInvalid={!!userFormErrs.emailErr}
              dir={getInputDirection(userForm.email)}
              required
            />

            <Form.Control.Feedback type="invalid">
              {userFormErrs.emailErr &&
                t[userFormErrs.emailErr]}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Username */}

          <Form.Group
            className="register-field"
            controlId="movies-register-username"
          >
            <Form.Label>
              {t.username}
            </Form.Label>

            <Form.Control
              type="text"
              name="username"
              size="lg"
              value={userForm.username}
              onChange={handleFormChange}
              placeholder={t.usernamePlaceholder}
              autoComplete="username"
              isInvalid={!!userFormErrs.usernameErr}
              dir="auto"
              required
            />

            <Form.Control.Feedback type="invalid">
              {userFormErrs.usernameErr &&
                t[userFormErrs.usernameErr]}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Password */}

          <Form.Group
            className="register-field"
            controlId="movies-register-password"
          >
            <Form.Label>
              {t.password}
            </Form.Label>

            <Form.Control
              type="password"
              name="password"
              size="lg"
              value={userForm.password}
              onChange={handleFormChange}
              placeholder={t.passwordPlaceholder}
              autoComplete="new-password"
              isInvalid={!!userFormErrs.passwordErr}
              aria-describedby="register-password-hint"
              dir={getInputDirection(userForm.password)}
              required
            />

            <Form.Control.Feedback type="invalid">
              {userFormErrs.passwordErr &&
                t[userFormErrs.passwordErr]}
            </Form.Control.Feedback>

            <div
              className="register-password-hint"
              id="register-password-hint"
            >
              {t.passwordHint}
            </div>
          </Form.Group>

          {/* Confirm Password */}

          <Form.Group
            className="register-field"
            controlId="movies-register-confirm-password"
          >
            <Form.Label>
              {t.confirmPassword}
            </Form.Label>

            <Form.Control
              type="password"
              name="confirmPassword"
              size="lg"
              value={userForm.confirmPassword}
              onChange={handleFormChange}
              placeholder={t.confirmPasswordPlaceholder}
              autoComplete="new-password"
              isInvalid={
                !!userFormErrs.confirmPasswordErr
              }
              dir={getInputDirection(
                userForm.confirmPassword
              )}
              required
            />

            <Form.Control.Feedback type="invalid">
              {userFormErrs.confirmPasswordErr &&
                t[userFormErrs.confirmPasswordErr]}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Register Button */}

          <div className="d-grid">
            <Button
              type="submit"
              className="movies-register-button"
              size="lg"
              disabled={isFormInvalid}
            >
              {t.createAccount}
            </Button>
          </div>

          {/* Login Link */}

          <div className="register-login">
            {t.alreadyHaveAccount}{" "}

            <Link to="/Login">
              {t.signIn}
            </Link>
          </div>

          {/* Footer */}

          <div className="register-footer">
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

export default Register;
