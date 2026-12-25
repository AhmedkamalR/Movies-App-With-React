# 🎬 Movies Land

A modern, responsive movie discovery application built with React, Redux, Vite, and the TMDB API.

Movies Land provides a cinematic browsing experience where users can discover popular movies, search for their favourite titles, explore detailed movie information, and manage a personalized favourites collection.

The application supports both English and Arabic, including RTL and LTR layouts.

---

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux](https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB-01B4E4?style=for-the-badge&logo=themoviedatabase&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

---

## ✨ Key Features

### Movie Discovery

- Browse popular movies using the TMDB API.
- Search for movies by title.
- Dynamic pagination based on API results.
- Explore detailed movie information.
- View movie posters, backdrops, ratings, genres, release dates, and overviews.

### Favourites Management

- Add movies to your favourites collection.
- Remove movies from your favourites.
- Real-time favourites counter.
- Persistent favourites using Local Storage.
- Centralized state management using Redux.
- Duplicate favourites prevention.

### Modern User Interface

- Cinematic dark theme with red accents.
- Responsive layouts for desktop, tablet, and mobile devices.
- Interactive movie cards.
- Modern navigation bar.
- Custom loading animations.
- Dedicated error and empty states.
- Custom 404 page.
- Smooth transitions and hover effects.

### Multilingual Support

- English and Arabic language options.
- RTL and LTR layout support.
- Localized interface text.
- Localized movie information through TMDB.
- Locale-based date and number formatting.
- Language preference persistence.

### Authentication Interfaces

- Login page.
- Registration page.
- Client-side form validation.
- Responsive authentication forms.

> Authentication pages are currently frontend demonstrations.
> Backend authentication and account management are planned
> for future development.

---

## 📱 Application Pages

| Page | Description |
| --- | --- |
| Home | Cinematic landing page and featured movie collection |
| Movies | Popular movies, search results, and dynamic pagination |
| Movie Details | Detailed information about individual movies |
| Favourites | Personalized movie collection stored locally |
| Login | Login interface with client-side validation |
| Register | Registration interface with client-side validation |
| Not Found | Custom 404 error page |

---

## 🏗️ Architecture

The application follows a component-based architecture with
separation between presentation, state management, and API
communication.

- **React:** Component-based user interface.
- **React Router:** Client-side navigation and routing.
- **Redux:** Centralized application state.
- **Redux Thunk:** Asynchronous API actions.
- **Axios:** HTTP requests and API communication.
- **Context API:** Application language management.
- **Local Storage:** Favourites and language persistence.
- **Vite:** Development server and production build tooling.

### Data Flow

```mermaid
flowchart TD
    A[React Components] --> B[Redux Actions]
    B --> C[API Service]
    C --> D[TMDB API]
    D --> C
    C --> B
    B --> E[Redux Store]
    E --> A
    E --> F[Local Storage]
```

---

## 📂 Project Structure

```text
Movies-App-With-React/
│
├── src/
│   ├── components/
│   │   ├── Favourites/
│   │   ├── Home/
│   │   ├── Loader/
│   │   ├── Login/
│   │   ├── MovieCard/
│   │   ├── Navbar/
│   │   ├── Register/
│   │   └── network/
│   │       ├── axiosConfig.jsx
│   │       └── MoviesAPIs.jsx
│   │
│   ├── pages/
│   │   ├── Movies.jsx
│   │   ├── MovieDetails.jsx
│   │   ├── NotFound.jsx
│   │   └── style.css
│   │
│   ├── store/
│   │   ├── actions/
│   │   ├── reducers/
│   │   └── store.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Before running the project, make sure you have:

- Node.js compatible with the installed Vite version.
- npm.
- Git.
- A valid TMDB API key.

### 1. Clone the Repository

```bash
git clone https://github.com/AhmedkamalR/Movies-App-With-React.git
```

### 2. Navigate to the Project Directory

```bash
cd Movies-App-With-React
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

You can obtain an API key from:

https://www.themoviedb.org/settings/api

The `.env` file is excluded from version control.

> Vite environment variables prefixed with `VITE_` are exposed
> to the client-side application. Do not use them to store
> confidential server-side credentials.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

---

## 📦 Available Scripts

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies from the lock file |
| `npm run dev` | Start the development server |
| `npm run build` | Generate a production build |
| `npm audit` | Check dependencies for known vulnerabilities |

---

## 🌐 API Integration

Movies Land uses The Movie Database (TMDB) API to retrieve
movie information.

### Supported Endpoints

| Endpoint | Purpose |
| --- | --- |
| `/3/movie/popular` | Retrieve popular movies |
| `/3/movie/{movie_id}` | Retrieve movie details |
| `/3/search/movie` | Search movies by title |

### API Features

- Centralized Axios configuration.
- Environment-based API configuration.
- Dynamic language parameters.
- Request cancellation using AbortController.
- Protection against outdated request responses.
- Request timeout handling.
- Loading and error state management.
- Retry functionality.

---

## ⚡ Performance & Code Quality

- Migration from Create React App to Vite.
- Lazy-loaded application routes.
- Lazy-loaded movie poster images.
- Optimized Redux state management.
- Centralized API communication.
- Reusable React components.
- Scoped component styling.
- Consistent code formatting.
- Dependency security updates.
- Production build generation.
- Generated build artifacts excluded from Git.

---

## 🔄 Project Evolution

Movies Land was originally developed as a React movie
application and has been modernized through a major
refactoring and redesign.

### Major Improvements

- Migrated the development environment to Vite.
- Redesigned the application interface.
- Improved responsive layouts.
- Added bilingual support.
- Refactored Redux actions and reducers.
- Implemented persistent favourites.
- Improved TMDB API integration.
- Added movie search and dynamic pagination.
- Improved loading and error handling.
- Updated dependencies and repository configuration.

---

## 🗺️ Future Improvements

- Real user authentication.
- Google Sign-In.
- User profiles.
- Cloud-based favourites synchronization.
- Advanced movie filters.
- Movie trailers.
- Watchlist management.
- Expanded automated testing.
- Further bundle size optimization.
- Live deployment.

---

## 🙏 Acknowledgements

Movie data and images are provided by
[The Movie Database (TMDB)](https://www.themoviedb.org/).

This product uses the TMDB API but is not endorsed or
certified by TMDB.

---

## 👨‍💻 Author

**Ahmed Kamal**

GitHub: [AhmedkamalR](https://github.com/AhmedkamalR)

---

## ⭐ Support

If you find this project interesting, consider giving
the repository a star.

---

<p align="center">
  Built with React and a passion for cinema.
</p>