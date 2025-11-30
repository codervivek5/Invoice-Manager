# Invoice Manager

A modern, full-featured invoice management application built with React, Vite, Firebase, and Tailwind CSS. Manage invoices, clients, and track payments effortlessly with real-time data synchronization.

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [Authentication](#authentication)
- [Available Routes](#available-routes)
- [Features Overview](#features-overview)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Contributing](#contributing)
- [License](#license)

## Features

✨ **Core Functionality**
- 🔐 **Google Authentication** - Secure login with Google OAuth
- 📋 **Invoice Management** - Create, edit, update, and delete invoices
- 👥 **Client Management** - Manage client information and contact details
- 💰 **Payment Tracking** - Track invoice status (Pending, Paid, Overdue)
- 📊 **Dashboard Analytics** - Visual charts and real-time statistics
  - Revenue breakdown by status
  - Invoice status distribution (pie chart)
  - Top 5 clients by revenue
- 🔄 **Real-time Sync** - Live data updates across all devices
- 📄 **PDF Export** - Generate and download invoices as PDF
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI** - Clean, intuitive interface with Tailwind CSS

## Tech Stack

**Frontend**
- React 19.2.0
- Vite 5.x
- Tailwind CSS
- Recharts (Data visualization)
- Lucide React (Icons)
- React Router DOM 7.9.6

**Backend & Services**
- Firebase 12.6.0
  - Authentication (Google OAuth)
  - Firestore (Real-time database)
  - Cloud Storage

**Development Tools**
- ESLint
- PostCSS
- npm/yarn

## Prerequisites

Before you begin, ensure you have:
- Node.js (v18 or higher)
- npm or yarn package manager
- A Firebase project with:
  - Firestore database enabled
  - Google OAuth authentication configured
  - Web app credentials

## Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/invoice-manager.git
cd invoice-manager
```

2. **Install dependencies**
```bash
npm install
```

## Configuration

### Firebase Setup

1. **Create a `.env` file** in the root directory with your Firebase credentials:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

2. **Firebase Configuration Location**: `src/firebase/config.js`

⚠️ **Important**: Never commit the `.env` file. It's already added to `.gitignore`.

## Project Structure

```
invoice-manager/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # Main dashboard with charts
│   │   ├── InvoiceForm.jsx        # Create/edit invoices
│   │   ├── InvoiceList.jsx        # View all invoices
│   │   ├── ClientManager.jsx      # Manage clients
│   │   ├── Layout.jsx             # Main layout wrapper
│   │   └── Login.jsx              # Authentication page
│   ├── context/
│   │   ├── AuthContext.jsx        # Authentication state
│   │   └── InvoiceContext.jsx     # Invoice data management
│   ├── firebase/
│   │   └── config.js              # Firebase initialization
│   ├── utils/
│   │   └── pdfGenerator.js        # PDF export utility
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── public/                        # Static assets
├── .env                          # Environment variables (not committed)
├── .gitignore                    # Git ignore rules
├── package.json                  # Dependencies
├── vite.config.js               # Vite configuration
├── tailwind.config.js           # Tailwind configuration
└── README.md                    # This file
```

## Usage

### Development Server

Start the development server:
```bash
npm run dev
```

The app will run at `http://localhost:5173`

### Build for Production

Create a production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Lint Code

Check for linting errors:
```bash
npm run lint
```

## Authentication

The application uses **Google OAuth** for secure authentication:

1. Users are redirected to login page if not authenticated
2. Click "Sign in with Google" button
3. Authenticate with your Google account
4. Automatically redirected to dashboard after successful login
5. User information (email, name, photo) is displayed in the sidebar
6. Click "Sign Out" to logout

**Protected Routes**: All routes except `/login` require authentication

## Available Routes

| Route | Component | Auth Required | Description |
|-------|-----------|---------------|-------------|
| `/login` | Login | ❌ No | User authentication page |
| `/` | Dashboard | ✅ Yes | Main dashboard with analytics |
| `/invoices` | InvoiceList | ✅ Yes | View all invoices |
| `/invoices/new` | InvoiceForm | ✅ Yes | Create new invoice |
| `/clients` | ClientManager | ✅ Yes | Manage clients |

## Features Overview

### 📊 Dashboard
- **Real-time Statistics**: Total dues, collected amount, pending invoices
- **Revenue Charts**: Visual breakdown of revenue by status
- **Status Distribution**: Pie chart showing invoice status distribution
- **Top Clients**: Bar chart showing top 5 earning clients
- **Quick Stats**: Overdue and total invoice counts

### 📋 Invoice Management
- **Create Invoice**: Form to add new invoices with client details
- **Edit Invoice**: Update existing invoice information
- **Delete Invoice**: Remove invoices
- **Status Tracking**: Mark invoices as Pending, Paid, or Overdue
- **PDF Export**: Download invoices as PDF files

### 👥 Client Management
- **Add Client**: Create new client profiles
- **Edit Client**: Update client information
- **Delete Client**: Remove client records
- **View All Clients**: List of all registered clients

### 📱 Responsive Design
- Mobile-first approach
- Works on desktop, tablet, and mobile devices
- Adaptive navigation and layouts

## Development

### Project Dependencies

```json
{
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "react-router-dom": "^7.9.6",
  "firebase": "^12.6.0",
  "recharts": "latest",
  "lucide-react": "^0.555.0",
  "html2canvas": "^1.4.1",
  "jspdf": "^3.0.4"
}
```

### Key Technologies

- **React Hooks**: useState, useEffect, useContext for state management
- **Context API**: Global state management for auth and invoices
- **Firebase Firestore**: NoSQL database with real-time listeners
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Fast build tool and dev server

## Building for Production

1. **Build the project**:
```bash
npm run build
```

2. **Output**: Optimized files in `dist/` directory

3. **Deploy**: Use your preferred hosting platform:
   - Vercel
   - Netlify
   - Firebase Hosting
   - GitHub Pages
   - AWS S3 + CloudFront

## Security Best Practices

✅ **Implemented**
- Environment variables for sensitive data
- Google OAuth for authentication
- Protected routes requiring authentication
- User-scoped Firestore data

⚠️ **Remember**
- Never commit `.env` file
- Use environment variables for all sensitive keys
- Enable Firestore security rules in production
- Set up proper CORS headers

## Troubleshooting

### Firebase Connection Issues
- Verify all environment variables are set correctly
- Check Firebase project credentials
- Ensure Firestore database is created
- Verify Google OAuth is configured

### Charts Not Displaying
- Ensure Recharts is installed: `npm install recharts`
- Check browser console for errors
- Verify invoice data exists in Firestore

### Authentication Not Working
- Clear browser cookies and cache
- Verify Google OAuth credentials
- Check Firebase authentication settings
- Ensure Google provider is enabled in Firebase

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the maintainers.

---

**Last Updated**: November 2025
**Version**: 1.0.0
**Maintained by**: Invoice Manager Team
