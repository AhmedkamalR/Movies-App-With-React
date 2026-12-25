
import React, {
  Suspense,
  useState,
  useEffect,
  useMemo,
} from "react";

import "./App.css";

import {
  BrowserRouter,
  Route,
  Switch,
} from "react-router-dom";

import { Provider } from "react-redux";

import Navbar from "./components/Navbar/Navbar";
import Loader from "./components/Loader/Loader";
import store from "./store/store";

// Lazy Loaded Pages

const Home = React.lazy(() =>
  import("./components/Home/Home.jsx")
);

const Login = React.lazy(() =>
  import("./components/Login/Login")
);

const Register = React.lazy(() =>
  import("./components/Register/Register")
);

const Movies = React.lazy(() =>
  import("./pages/Movies")
);

const MovieDetails = React.lazy(() =>
  import("./pages/MovieDetails")
);

const Favourite = React.lazy(() =>
  import("./components/Favourites/Favourite")
);

const NotFound = React.lazy(() =>
  import("./pages/NotFound.jsx")
);

// Language Context

export const LanguageContext = React.createContext({
  language: "en",
  setLanguage: () => {},
});

function App() {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem(
      "movies-land-language"
    );

    return savedLanguage === "ar" ? "ar" : "en";
  });

  const isArabic = language === "ar";

  // Save Language and Update Document Direction

  useEffect(() => {
    localStorage.setItem(
      "movies-land-language",
      language
    );

    document.documentElement.lang = language;

    document.documentElement.dir = isArabic
      ? "rtl"
      : "ltr";
  }, [language, isArabic]);

  // Language Context Value

  const languageContextValue = useMemo(
    () => ({
      language,
      setLanguage,
    }),
    [language]
  );

  return (
    <Provider store={store}>
      <LanguageContext.Provider
        value={languageContextValue}
      >
        <BrowserRouter>
          <div
            className="App movies-land-app"
            dir={isArabic ? "rtl" : "ltr"}
          >
            <Navbar />

            <div className="movies-land-main">
              <Suspense fallback={<Loader />}>
                <Switch>

                  <Route
                    path="/"
                    exact
                    component={Home}
                  />

                  <Route
                    path="/Movies"
                    exact
                    component={Movies}
                  />

                  <Route
                    path="/Movies/:id"
                    exact
                    component={MovieDetails}
                  />

                  <Route
                    path="/Favourites"
                    exact
                    component={Favourite}
                  />

                  <Route
                    path="/Login"
                    exact
                    component={Login}
                  />

                  <Route
                    path="/Register"
                    exact
                    component={Register}
                  />

                  <Route component={NotFound} />

                </Switch>
              </Suspense>
            </div>
          </div>
        </BrowserRouter>
      </LanguageContext.Provider>
    </Provider>
  );
}

export default App;
