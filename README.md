# FASSET Career Portal Client

A React-based web application for the FASSET (Finance and Accounting Services Sector Education and Training) Career Portal. This portal serves as a platform for learners, employers, and administrators to manage career pathways, programs, and applications in the financial services sector.

---

## 🎯 Overview

The Career Portal Client is a comprehensive web application that enables:

- **Learners**: Browse career paths, manage profiles, and apply to programmes
- **Employers**: Create and manage programme windows and review applications
- **Administrators**: Oversee learners, employers, programmes, and approve/reject opportunities

---

## 🏗️ Technology Stack

### Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React Client)                         │
│                                                                         │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                      User Interface Layer                        │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌─────────────┐ │  │
│  │  │  Pages    │  │Components  │  │   Forms    │  │  Modals    │ │  │
│  │  │ (Routes)  │  │(Reusable)  │  │(Validation)│  │(Dialogs)   │ │  │
│  │  └────────────┘  └────────────┘  └────────────┘  └─────────────┘ │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                  │                                      │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                   State Management Layer                         │  │
│  │         ┌───────────────────────────────────────┐              │  │
│  │         │   React Query (@tanstack/react-query) │              │  │
│  │         │   - Data Fetching & Caching          │              │  │
│  │         │   - Synchronization                  │              │  │
│  │         └───────────────────────────────────────┘              │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                  │                                      │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                   UI Framework Layer                            │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │  │
│  │  │ Material-UI  │  │  MUI X       │  │  Custom Components  │ │  │
│  │  │ (MUI)        │  │  Charts/Grid │  │  & Utilities        │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                  │                                      │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                   Styling & Theme Layer                         │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │  │
│  │  │  Emotion.js  │  │   MUI Theme  │  │   Custom Styles     │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────────┘  │
│                                  │                                      │
│  ┌──────────────────────────────────────────────────────────────────┐  │
│  │                   Utilities & Libraries                         │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │  │
│  │  │   Formik     │  │   Yup        │  │   Axios              │ │  │
│  │  │ + Validation │  │ (Validation) │  │ (HTTP Client)        │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────────────┘ │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │  │
│  │  │  React Router│  │   Draft.js   │  │   XLSX               │ │  │
│  │  │ (Routing)    │  │(Rich Editor) │  │ (Excel Export)       │ │  │
│  │  └──────────────┘  └──────────────┘  └──────────────────────┘ │  │
│  └──────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                                   │ HTTPS/REST API
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         BACKEND API SERVER                              │
│                    (Node.js/Express - Separate Repo)                    │
│                          http://localhost:8000                          │
│                      /api/v1/[endpoints]                                │
└─────────────────────────────────────────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                           DATABASE                                      │
│                    (PostgreSQL / MongoDB)                               │
└─────────────────────────────────────────────────────────────────────────┘
```

### Frontend Stack

| Layer                | Technology             | Purpose                                           |
| -------------------- | ---------------------- | ------------------------------------------------- |
| **Framework**        | React 18+              | UI library for building interactive interfaces    |
| **State Management** | React Query (TanStack) | Server state management, data fetching & caching  |
| **UI Framework**     | Material-UI (MUI)      | Pre-built Material Design components              |
| **Charting**         | MUI X Charts           | Data visualization (pie, bar, line charts)        |
| **Data Grid**        | MUI X Data Grid        | Advanced table/grid functionality with pagination |
| **Styling**          | Emotion.js             | CSS-in-JS styling solution                        |
| **Theming**          | MUI Theme System       | Light/Dark mode support with customizable themes  |
| **Routing**          | React Router v6        | Client-side routing and navigation                |
| **Forms**            | Formik + Yup           | Form state management and validation              |
| **Rich Text Editor** | Draft.js               | WYSIWYG editor for text content                   |
| **HTTP Client**      | Axios                  | API communication with interceptors               |
| **Export**           | XLSX (SheetJS)         | Excel file generation and export                  |
| **Icons**            | Material-UI Icons      | Comprehensive icon library                        |
| **Build Tool**       | Create React App       | Build configuration and bundling                  |
| **Package Manager**  | npm                    | Dependency management                             |

### Development Tools

| Tool                     | Purpose                                  |
| ------------------------ | ---------------------------------------- |
| **React Query DevTools** | Debugging & monitoring React Query state |
| **ESLint**               | Code quality and style enforcement       |
| **Prettier**             | Code formatting                          |
| **Git**                  | Version control                          |

---

## 📋 Prerequisites

Before running the application, ensure you have the following installed:

- **Node.js** v14.0 or higher ([Download](https://nodejs.org/))
- **npm** v6.0 or higher (comes with Node.js)
- **Git** (for cloning the repository)
- **Backend API Server** running on `http://localhost:8000` (See backend setup)

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check Git version
git --version
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
# Clone the repository
git clone https://github.com/Fasset-Org/career-portal-client.git

# Navigate to the project directory
cd career-portal-client
```

### 2. Install Dependencies

```bash
# Install all npm packages
npm install
```

This will install all required packages listed in `package.json`, including:

- React and React Router
- Material-UI and MUI X packages
- React Query
- Axios
- Formik and Yup
- And all other dependencies

### 3. Configure Environment Variables

Create a `.env` file in the root directory with the following configuration:

```env
# API Configuration
REACT_APP_API_BASE_URL=http://localhost:8000/api/v1

# Application Configuration
REACT_APP_NAME=FASSET Career Portal
REACT_APP_VERSION=1.0.0

# Feature Flags (optional)
REACT_APP_ENABLE_ANALYTICS=true
REACT_APP_ENABLE_DEVTOOLS=true
```

### 4. Start the Development Server

```bash
# Start the React development server
npm start
```

The application will automatically open in your default browser at:

```
http://localhost:3000
```

### 5. Build for Production

```bash
# Create an optimized production build
npm run build
```

The build artifacts will be generated in the `build/` directory.

---

## 📱 Application Features by User Type

### For Learners

- ✅ User Registration & Email Verification
- ✅ Complete Profile (Personal, Education, Skills, Certificates, Documents)
- ✅ Browse Open Programmes
- ✅ Apply to Programmes
- ✅ Track Application Status
- ✅ View Career Guides
- ✅ Career Interest Assessment

### For Employers

- ✅ Company Registration & Approval Workflow
- ✅ Create & Manage Programme Windows
- ✅ View Applications & Applicant Details
- ✅ Shortlist/Reject Applicants
- ✅ Download Applicant Documents
- ✅ View Dashboard with Analytics
- ✅ Export Reports (CSV/Excel)
- ✅ Manage Admin Users

### For Administrators

- ✅ Manage Learners
- ✅ Manage Employers (Approve/Reject)
- ✅ Manage Programmes
- ✅ Approve/Reject Programme Windows
- ✅ View Analytics & Reports
- ✅ User Management
- ✅ System-wide Analytics Dashboard

---

## 📂 Project Structure

```
career-portal-client/
├── public/                          # Static files
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
│
├── src/
│   ├── components/                  # Reusable components
│   │   ├── admin/                   # Admin-specific components
│   │   ├── modals/                  # Modal dialogs
│   │   ├── form-components/         # Form input components
│   │   ├── customization/           # Custom components
│   │   ├── navigation/              # Navigation components
│   │   └── [Other Components]       # Various feature components
│   │
│   ├── pages/                       # Page components (routes)
│   │   ├── auth/                    # Authentication pages
│   │   ├── user/                    # User-specific pages
│   │   ├── employer/                # Employer pages
│   │   ├── bottom-tabs/             # Tab navigation pages
│   │   └── [Other Pages]            # Various feature pages
│   │
│   ├── data/                        # Static data & constants
│   │   └── careerGuide.js
│   │
│   ├── images/                      # Images & assets
│   │
│   ├── App.js                       # Main App component with routes
│   ├── App.css                      # Global styles
│   ├── index.js                     # React entry point
│   ├── index.css                    # Global CSS
│   ├── theme.js                     # MUI theme configuration
│   ├── apiQuries.js                 # API integration layer
│   ├── setupTests.js                # Test configuration
│   ├── reportWebVitals.js           # Performance monitoring
│   └── staticwebapp.config.json     # Azure Static Web Apps config
│
├── build/                           # Production build (generated)
│
├── android/                         # Capacitor Android build
│
├── db/                              # Database utilities
│   └── data.js
│
├── .env                             # Environment variables (create this)
├── package.json                     # Project dependencies & scripts
├── package-lock.json                # Dependency lock file
├── capacitor.config.ts              # Capacitor mobile config
├── README.md                        # This file
├── TESTING_CASES.md                 # Comprehensive test cases
├── Career_Portal_Testing_Cases.xlsx # Test cases in Excel format
└── generate_excel.js                # Script to generate test Excel
```

---

## 🔧 Available Scripts

### Development

```bash
# Start development server with hot reload
npm start

# Run tests in watch mode
npm test

# Run tests with coverage
npm test -- --coverage
```

### Production

```bash
# Create optimized production build
npm run build

# Run production build (requires build first)
npm run serve

# Analyze bundle size
npm run analyze
```

### Maintenance

```bash
# Eject from Create React App (irreversible)
npm run eject

# Format code with Prettier
npm run format

# Run ESLint
npm run lint
```

---

## 🔌 API Integration

### Base URL

All API calls are routed through the Axios instance configured in `apiQuries.js`:

```javascript
const API_BASE_URL = "http://localhost:8000/api/v1";
```

### Request/Response Flow

1. **Request**: Component calls `ApiQueries.methodName()`
2. **Axios Interceptor**: Attaches JWT token to Authorization header
3. **API Call**: POST/GET/PUT/DELETE request to backend
4. **Response**: Returned to component (Promise-based)
5. **React Query**: Caches response and handles state updates

### Example API Call

```javascript
// Using React Query
const { data, isLoading, error } = useQuery({
  queryKey: ["userInfo"],
  queryFn: () => ApiQueries.userInfo()
});
```

---

## 🎨 Theme & Styling

### Dark/Light Mode

The application supports theme switching via Material-UI's theming system:

```javascript
// From theme.js
const themeLight = createTheme({
  /* light theme config */
});
const themeDark = createTheme({
  /* dark theme config */
});

// Toggle with setThemeMode()
```

### Customization

Theme colors and styles are defined in `src/theme.js`. Modify this file to customize:

- Primary/Secondary colors
- Typography
- Component styles
- Breakpoints

---

## 📊 Key API Endpoints

### Authentication

- `POST /auth/login` - User login
- `POST /auth/register` - User registration
- `POST /auth/registerEmployer` - Employer registration
- `POST /auth/verifyEmail` - Email verification
- `GET /auth/logout` - User logout

### User Management

- `GET /user/info` - Get current user info
- `PUT /user/profile` - Update user profile
- `GET /learners` - List learners (admin)
- `GET /employers` - List employers (admin)

### Programmes & Windows

- `GET /programmes` - List programmes
- `POST /programmes` - Create programme (admin)
- `GET /programme-window` - List programme windows
- `POST /programme-window` - Create window (employer)

### Applications

- `POST /applications` - Submit application
- `GET /applications` - List applications
- `PUT /applications/:id` - Update application

### Dashboard & Reports

- `GET /dashboard/admin` - Admin dashboard data
- `GET /dashboard/employer` - Employer dashboard data
- `GET /dashboard/report-stats` - Report statistics

---

## 🚨 Troubleshooting

### Port 3000 Already in Use

```bash
# Windows - Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### API Connection Issues

1. Verify backend server is running on `http://localhost:8000`
2. Check `.env` file has correct `REACT_APP_API_BASE_URL`
3. Ensure CORS is enabled on backend
4. Check browser console for network errors

### Dependencies Installation Issues

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Clear build cache and rebuild
rm -rf build/
npm run build
```

---

## 📚 Documentation

- [React Documentation](https://react.dev/)
- [Material-UI Documentation](https://mui.com/)
- [React Query Documentation](https://tanstack.com/query/latest)
- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [Formik Documentation](https://formik.org/)

---

## 🔐 Security Considerations

- **Authentication**: JWT tokens stored in localStorage
- **HTTPS**: All API calls use HTTPS in production
- **CORS**: Configured on backend for cross-origin requests
- **Input Validation**: Formik + Yup for client-side validation
- **Password Security**: Hashed on backend, never stored locally
- **File Upload**: Server-side validation and scanning

---

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/feature-name`
2. Commit changes: `git commit -m 'Add feature'`
3. Push to branch: `git push origin feature/feature-name`
4. Open a Pull Request

---

## 📝 Testing

Comprehensive test cases are available in:

- **Markdown Format**: `TESTING_CASES.md` (500+ test cases)
- **Excel Format**: `Career_Portal_Testing_Cases.xlsx`

Test cases cover:

- ✅ Authentication & Authorization
- ✅ Learner Features
- ✅ Employer Features
- ✅ Admin Features
- ✅ Data Validation
- ✅ Error Handling
- ✅ Performance & Security
- ✅ Accessibility (WCAG 2.1)
- ✅ Browser Compatibility

---

## 📄 License

This project is proprietary software of FASSET. All rights reserved.

---

## 📧 Support & Contact

For issues, questions, or support:

- **Email**: support@fasset.org.za
- **GitHub Issues**: [Report Bug](https://github.com/Fasset-Org/career-portal-client/issues)

---

## 🔄 Deployment

### Development Environment

```bash
npm start
# Runs on http://localhost:3000
```

### Staging/Production

```bash
npm run build
# Build is created in /build directory
# Can be deployed to Vercel, Netlify, Azure Static Web Apps, etc.
```

---

## 📈 Performance Optimization

- **Code Splitting**: Lazy loading of routes with React.lazy()
- **Caching**: React Query handles automatic caching
- **Image Optimization**: Images optimized for web
- **Bundle Minification**: Production build minified
- **Memoization**: Unused re-renders prevented with React.memo()

---

**Last Updated**: January 16, 2026  
**Version**: 1.0.0  
**Status**: Active Development
#   c a r e e r - p o r t a l - c l i e n t - v 2  
 