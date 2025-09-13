# EventSphere - Expo Management System

A comprehensive expo management platform with role-based access control for administrators, exhibitors, and attendees.

## 🎯 Features

### User Roles & Authentication
- **Role-based login**: Admin/Organizer, Exhibitor, Attendee
- **Secure authentication**: Password encryption, reset/forgot functionality
- **JWT-based sessions**: Secure token management

### Admin/Organizer Features
- **Event Management**: Create, edit, or delete expo events (title, date, theme, etc.)
- **Booth Allocation**: Assign booths using a floor plan
- **Exhibitor Management**: Approve/reject applications, assign booths
- **Schedule Management**: Add and manage sessions, speakers, and time slots
- **Analytics & Reporting**: Real-time data on booth traffic, session engagement, and attendee activity

### Exhibitor Features
- **Registration & Profile**: Submit company details, documents, and products/services
- **Booth Selection**: Choose available booths from the floor plan
- **Booth Setup**: Add staff info, product listings, and visuals
- **Messaging**: Communicate with organizers and nearby exhibitors

### Attendee Features
- **Event Access**: View full expo info (schedules, booths, exhibitors)
- **Registration**: Sign up for events, sessions, or workshops
- **Search & Interaction**: Filter exhibitors, view profiles, contact via chat or email
- **Personal Schedule**: Bookmark sessions and get reminders

### General Functionalities
- **Real-time updates** on schedules, booths, and user actions
- **Feedback system** for suggestions or issue reporting
- **Responsive design** with modern UI/UX
- **Offline mode** support for demonstration purposes

## 🛠 Tech Stack

### Frontend
- **React.js**: Modern UI library
- **Material-UI**: Component library with pink theme
- **Redux Toolkit**: State management
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication
- **React Toastify**: Toast notifications

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **MongoDB**: NoSQL database (optional for offline mode)
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication tokens
- **bcryptjs**: Password hashing
- **Nodemailer**: Email services
- **Multer**: File upload handling

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd eventsphere-management
   ```

2. **Run the setup script**
   ```bash
   node setup.js
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

### Default Admin Login
- **Email**: admin@eventsphere.com
- **Password**: admin123

## 🔧 Configuration

### Environment Variables

The setup script creates a `backend/.env` file with default values. You can customize:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration (optional for offline mode)
# MONGODB_URI=mongodb://localhost:27017/eventsphere

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Email Configuration (for password reset)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with pink theme
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Interactive Elements**: Hover effects, animations, and smooth transitions
- **Accessibility**: WCAG compliant design
- **Loading States**: Proper loading indicators and error handling

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt encryption for passwords
- **Role-based Access**: Granular permissions for different user types
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Protection against brute force attacks
- **CORS Protection**: Cross-origin request security

## 📊 Database Schema

### Users
- Authentication details (email, password)
- Profile information (name, company, position)
- Role-based permissions (admin, exhibitor, attendee)
- Verification and approval status

### Events
- Event details (title, description, theme)
- Location and scheduling information
- Capacity and pricing settings
- Floor plan and booth management

### Booths
- Booth specifications (size, price, location)
- Assignment and reservation status
- Exhibitor information and setup details

### Sessions
- Session details (title, description, speaker)
- Scheduling and registration information
- Attendee capacity and management

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or local MongoDB
2. Configure environment variables
3. Deploy to Heroku, Vercel, or your preferred platform
4. Set up domain and SSL

### Frontend Deployment
1. Build the React application: `npm run build`
2. Deploy to Netlify, Vercel, or your preferred platform
3. Configure environment variables for API endpoints

## 🐛 Troubleshooting

### Common Issues

**1. Network Connection Error**
- Check if backend server is running on port 5000
- Verify CORS configuration in backend/.env
- Ensure frontend is running on port 3000

**2. Authentication Issues**
- Clear browser localStorage and try again
- Check JWT_SECRET in backend/.env
- Verify token expiration settings

**3. Database Connection**
- The system runs in offline mode if MongoDB is not configured
- All features work with mock data for demonstration
- Configure MONGODB_URI in backend/.env for full functionality

**4. Port Already in Use**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9
# Or change port in .env file
PORT=5001
```

**5. Module Not Found Errors**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Development Tips

1. **Use the setup script**: `node setup.js` for initial setup
2. **Check logs**: Backend logs are in console
3. **Hot reload**: Backend uses nodemon for automatic restarts
4. **Environment variables**: Always use .env for configuration
5. **Offline mode**: System works without database for demo purposes

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Update password
- `POST /api/auth/forgotpassword` - Forgot password
- `PUT /api/auth/resetpassword/:token` - Reset password

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (Admin)
- `PUT /api/events/:id` - Update event (Admin)
- `DELETE /api/events/:id` - Delete event (Admin)

### Booths
- `GET /api/booths` - Get all booths
- `GET /api/booths/:id` - Get single booth
- `POST /api/booths` - Create booth (Admin)
- `PUT /api/booths/:id` - Update booth
- `DELETE /api/booths/:id` - Delete booth (Admin)

### Sessions
- `GET /api/sessions` - Get all sessions
- `GET /api/sessions/:id` - Get single session
- `POST /api/sessions` - Create session (Admin)
- `PUT /api/sessions/:id` - Update session (Admin)
- `DELETE /api/sessions/:id` - Delete session (Admin)

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)

### Messages
- `GET /api/messages` - Get user messages
- `POST /api/messages` - Send message
- `PUT /api/messages/:id` - Update message
- `DELETE /api/messages/:id` - Delete message

### Feedback
- `GET /api/feedback` - Get all feedback (Admin)
- `GET /api/feedback/:id` - Get single feedback
- `POST /api/feedback` - Create feedback
- `PUT /api/feedback/:id` - Update feedback
- `DELETE /api/feedback/:id` - Delete feedback

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Check the troubleshooting section above
- Review the API documentation
- Open an issue on GitHub

---

**Note**: This system is designed to work both with and without a database connection. In offline mode, all features work with mock data for demonstration purposes. 