#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 EventSphere Setup Script');
console.log('============================\n');

// Create backend .env file if it doesn't exist
const backendEnvPath = path.join(__dirname, 'backend', '.env');
if (!fs.existsSync(backendEnvPath)) {
  const envContent = `# Server Configuration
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
`;

  fs.writeFileSync(backendEnvPath, envContent);
  console.log('✅ Created backend/.env file');
} else {
  console.log('✅ backend/.env file already exists');
}

// Create uploads directory
const uploadsDir = path.join(__dirname, 'backend', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('✅ Created uploads directory');
} else {
  console.log('✅ uploads directory already exists');
}

console.log('\n📋 Setup Complete!');
console.log('\n🔧 Next Steps:');
console.log('1. Install dependencies: npm install');
console.log('2. Start the development server: npm run dev');
console.log('3. Access the application at http://localhost:3000');
console.log('\n👤 Default Admin Login:');
console.log('   Email: admin@eventsphere.com');
console.log('   Password: admin123');
console.log('\n💡 Note: The system will run in offline mode if MongoDB is not configured.');
console.log('   All features will work with mock data for demonstration purposes.'); 