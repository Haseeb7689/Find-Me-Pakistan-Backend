# FindMe Pakistan — Server

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green.svg)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.x-blue.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-6.x-brightgreen.svg)](https://mongodb.com/)
[![JWT](https://img.shields.io/badge/JWT-Authentication-orange.svg)](https://jwt.io/)

Professional, production-ready backend API for FindMe Pakistan - a comprehensive platform for managing missing person reports and sighting information with advanced notification and administrative features.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture & Key Components](#architecture--key-components)
- [API Endpoints](#api-endpoints)
- [Authentication & Security](#authentication--security)
- [Email & PDF Workflows](#email--pdf-workflows)
- [Data Models](#data-models)
- [Environment Configuration](#environment-configuration)
- [Installation & Setup](#installation--setup)
- [Testing & Rate Limiting](#testing--rate-limiting)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Project Overview

FindMe Pakistan is a robust Express.js and MongoDB backend system designed to facilitate the search and recovery of missing persons. The platform provides comprehensive tools for users to report missing individuals, submit sightings, and enables administrators to manage cases effectively.

**Server Entry Point:** `Server/index.js`

---

## ✨ Features

### Core Functionality

- **User Management**: Complete registration, verification, and role-based authentication system
- **Missing Person Reports**: Create, manage, and search missing person reports with image uploads
- **Sighting System**: Report and track sightings linked to missing person cases
- **Administrative Tools**: Status updates, case management, and user administration
- **Email Notifications**: Comprehensive email system for all platform activities
- **PDF Generation**: Automated report generation for cases and status updates
- **Rate Limiting**: API protection against abuse and spam

### Authentication Features

- JWT-based secure authentication
- Email verification system
- Role-based access control (User/Admin)
- Secure password handling

### Advanced Features

- Image upload and storage using Multer
- Automated email notifications for all major events
- PDF report generation with professional formatting
- Admin dashboard capabilities
- Contact form system

---

## 🛠 Tech Stack

### Backend Framework

- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

### Authentication & Security

- **JSON Web Tokens (JWT)** - Secure authentication
- **bcrypt** - Password hashing
- **crypto** - Node.js crypto module for secure token generation
- **Rate limiting middleware** - API protection

### File Handling & Storage

- **Multer** - File upload middleware (memory storage)
- **Buffer storage** - Image data handling

### Email & Communication

- **Nodemailer** - Email service
- **Gmail SMTP** - Email transport
- **HTML email templates** - Professional email formatting

### PDF Generation

- **Custom PDF utilities** - Report generation
- **Professional formatting** - Structured document output

### Development Tools

- **dotenv** - Environment variable management
- **CORS** - Cross-origin resource sharing
- **Express middleware** - Request processing

---

## 🏗 Architecture & Key Components

### Controllers

- **Authentication Controller** (`auth.controllers.js`)

  - `registerUser` - User registration with verification
  - `loginUser` - User authentication
  - `loginAdmin` - Admin authentication

- **Verification Controller** (`verify.controllers.js`)

  - `verifyUser` - Email verification handling

- **Missing Person Controller** (`missingPerson.controllers.js`)

  - `createMissingPerson` - Create new missing person reports
  - `getAllMissingPersons` - Retrieve all reports
  - `getMissingPersonById` - Get specific report details
  - `getUserMissingPersonsPosts` - User's personal reports
  - `deleteMissingPerson` - Remove reports

- **Sighting Controller** (`sighting.controllers.js`)

  - `createSighting` - Report new sightings

- **Admin Controller** (`admin.controllers.js`)

  - `updateReportStatusController` - Update case status
  - `deleteReportController` - Admin report deletion
  - `deleteUserController` - User account management

- **Contact Controller** (`contactUs.controllers.js`)
  - `contactFormController` - Handle contact form submissions

### Middleware

- **Authentication Middleware** (`auth.middleware.js`)

  - JWT token verification and user authentication

- **Admin Middleware** (`admin.middleware.js`)

  - Role-based access control for admin functions

- **Rate Limiter Middleware** (`rateLimiter.middleware.js`)
  - API request rate limiting and spam protection

### Database Models

- **User Model** (`Register`) - User accounts and authentication
- **Missing Person Model** (`MissingPerson`) - Missing person reports and data
- **Sighting Model** (`Sighting`) - Sighting reports and information

---

## 🔌 API Endpoints

### Authentication Routes

```
POST /auth/register          → User registration
GET  /auth/verify/:token     → Email verification
POST /auth/login             → User login
POST /auth/login/admin       → Admin login
```

### Missing Person Routes

```
POST   /api/missing-persons/              → Create missing person report (Auth + File Upload)
GET    /api/missing-persons/              → Get all missing person reports
GET    /api/missing-persons/:id           → Get specific report by ID
GET    /api/missing-persons/your-posts    → Get user's own reports (Auth Required)
DELETE /api/missing-persons/:id           → Delete report (Auth Required)
```

### Sighting Routes

```
POST /api/sighting/:relatedReport         → Report a sighting (Auth Required)
```

### Admin Routes

```
PATCH  /api/admin/update-status/:id       → Update report status (Admin Only)
DELETE /api/admin/delete-report/:id       → Delete report (Admin Only)
DELETE /api/admin/delete-user/:id         → Delete user account (Admin Only)
```

### Contact Routes

```
POST /api/contact/                        → Submit contact form
```

---

## 🔐 Authentication & Security

### JWT Implementation

- Secure token generation using `process.env.JWT_SECRET`
- Token payload includes: `{ id, email, role }`
- Middleware-based token verification
- Role-based route protection

### Security Features

- Password hashing with bcrypt
- Email verification system
- Rate limiting protection
- CORS configuration
- Input validation and sanitization

### Access Control

- **Public Routes**: Registration, login, public missing person listings
- **Authenticated Routes**: Creating reports, sightings, user dashboard
- **Admin Routes**: Status updates, deletions, user management

---

## 📧 Email & PDF Workflows

### Email System

**Transport Configuration**: Nodemailer with Gmail SMTP

### Email Templates & Notifications

- **New Missing Person Alert** (`sendMissingPersonAlert`) - Notify admins of new reports
- **Sighting Alert** (`sendSightingAlert`) - Notify original poster of sightings
- **Status Update** (`sendReportUpdate`) - Case status change notifications
- **Report Deletion** (`sendDeletionNoticeEmail`) - Deletion confirmations
- **Account Deletion** (`sendAccountDeletionEmail`) - Account removal notices
- **Contact Form** (`sendContactEmails`) - Contact form submissions
- **Welcome Email** (`sendWelcomeEmail`) - Post-verification welcome message

### PDF Generation

- **Missing Person Reports** (`generateMissingPersonPDF`) - Comprehensive case reports
- **Status Updates** (`generateStatusUpdatePDF`) - Case status change documents
- Professional formatting with case details and images
- Automatic email attachment

---

## 📊 Data Models

### User Model (Register)

```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (default: 'user'),
  isVerified: Boolean,
  verificationToken: String,
  timestamps: true
}
```

### Missing Person Model

```javascript
{
  personalDetails: {
    fullName: String,
    age: Number,
    gender: String,
    physicalDescription: String,
    lastKnownLocation: String,
    dateLastSeen: Date,
    circumstances: String
  },
  images: [{
    data: Buffer,
    contentType: String
  }],
  userId: ObjectId (ref: 'Register'),
  reportStatus: String (default: 'active'),
  contactInformation: Object,
  timestamps: true
}
```

### Sighting Model

```javascript
{
  reportedBy: ObjectId (ref: 'Register'),
  relatedReport: ObjectId (ref: 'MissingPerson'),
  sightingLocation: String,
  sightingDate: Date,
  clothingDescription: String,
  wasInHospital: Boolean,
  wasWithSomeone: Boolean,
  additionalInformation: String,
  timestamps: true
}
```

---

## ⚙️ Environment Configuration

Create a `.env` file in the `Server/` directory:

```env
# Database Configuration
CONN_STRING=mongodb://localhost:27017/findme-pakistan

# Server Configuration
PORT=5000

# Authentication
JWT_SECRET=your-super-secret-jwt-key

# Email Configuration (Gmail SMTP)
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-specific-password
```

### Environment Variables Explained

- **CONN_STRING**: MongoDB connection string
- **PORT**: Server port (default: 5000)
- **JWT_SECRET**: Secret key for JWT token signing
- **EMAIL_USER**: Gmail account for sending emails
- **EMAIL_PASS**: Gmail app-specific password (recommended over account password)

---

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v18.x or higher)
- MongoDB (v6.x or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the Repository**

   ```bash
   git clone <repository-url>
   cd findme-pakistan
   ```

2. **Install Root Dependencies**

   ```bash
   npm install
   ```

3. **Install Server Dependencies**

   ```bash
   cd Server
   npm install
   ```

4. **Environment Setup**

   ```bash
   # Create environment file
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Database Setup**

   - Ensure MongoDB is running
   - Create database: `findme-pakistan`
   - Models will be created automatically on first run

6. **Start Development Server**

   ```bash
   npm run dev
   # or
   node index.js
   ```

7. **Verify Installation**
   - Server should start on configured PORT
   - Database connection should be established
   - API endpoints should be accessible

---

## 🧪 Testing & Rate Limiting

### Rate Limiting Configuration

- **Global Rate Limiting**: Applied to all API endpoints
- **Configurable Limits**: Requests per window period
- **IP-based Tracking**: Individual client limitations
- **Error Responses**: Proper HTTP status codes for rate limit exceeded

### Testing Recommendations

```bash
# API Testing
curl -X GET http://localhost:5000/api/missing-persons/

# Authentication Testing
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# File Upload Testing
curl -X POST http://localhost:5000/api/missing-persons/ \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -F "image=@path/to/image.jpg" \
  -F "fullName=John Doe"
```

---

## 📁 Project Structure

```
FindMe-Pakistan/
├── Server/
│   ├── controllers/
│   │   ├── auth.controllers.js
│   │   ├── verify.controllers.js
│   │   ├── missingPerson.controllers.js
│   │   ├── sighting.controllers.js
│   │   ├── admin.controllers.js
│   │   └── contactUs.controllers.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── admin.middleware.js
│   │   └── rateLimiter.middleware.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── missingPerson.routes.js
│   │   ├── sighting.routes.js
│   │   ├── admin.routes.js
│   │   └── contactUs.routes.js
│   ├── schema/
│   │   └── mongose.model.js
│   ├── utils/
│   │   ├── sendEmail.js
│   │   ├── pdfGenerator.js
│   │   └── EmailsLayout/
│   │       ├── notifyAdminNewPost.js
│   │       ├── sightingReport.js
│   │       ├── statusUpdate.js
│   │       ├── deleteReport.js
│   │       ├── accountDeletion.js
│   │       ├── contactUsEmailLayout.js
│   │       └── successVerifyEmail.js
│   ├── index.js
│   ├── package.json
│   └── .env
└── README.md
```

---

## 🤝 Contributing

We welcome contributions to the FindMe Pakistan project. Please follow these guidelines:

### Development Workflow

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Make your changes
4. Write or update tests
5. Commit your changes (`git commit -am 'Add new feature'`)
6. Push to the branch (`git push origin feature/new-feature`)
7. Create a Pull Request

### Code Standards

- Follow existing code formatting and style
- Add JSDoc comments for new functions
- Ensure all tests pass
- Update documentation as needed

### Bug Reports

- Use GitHub Issues for bug reports
- Include detailed reproduction steps
- Provide system information and logs

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## 📞 Support & Contact

For support, questions, or contributions, please:

- Open an issue on GitHub
- Contact the development team through the contact form
- Review the documentation for common questions

---

**FindMe Pakistan Server** - Helping reunite families and communities through technology.

## 👨‍💻 Developer

**Haseeb ur Rehman**  
_Full-Stack Software Engineer & UI/UX Designer_

### Expertise & Technologies

- **Frontend Development**: Next.js, React.js, Modern JavaScript (ES6+)
- **Backend Development**: Node.js, Express.js, RESTful APIs
- **Database Technologies**: PostgreSQL, MongoDB, MySQL, NEON
- **UI/UX Design**: Figma, Prototype Engineering, User Experience Design
- **Full-Stack Development**: End-to-end application development
- **Modern Web Technologies**: Responsive design, Progressive Web Apps
- **Database Design**: Schema design, Query optimization, Data modeling
- **API Development**: RESTful services, Authentication systems, Middleware

### Contact

📧 **Email**: [raoh2651@gmail.com](mailto:raoh2651@gmail.com)  
💼 **Role**: Professional Full-Stack Developer & UI/UX Designer

---

## 📞 Support & Contact

For support, questions, or contributions, please:

- **Direct Contact**: Email Haseeb ur Rehman at [raoh2651@gmail.com](mailto:raoh2651@gmail.com)
- Open an issue on GitHub for bug reports and feature requests
- Contact through the application's contact form
- Review the documentation for common questions and setup guidance

---

**FindMe Pakistan Server** - Helping reunite families and communities through technology.  
_Developed with ❤️ by Haseeb ur Rehman_
