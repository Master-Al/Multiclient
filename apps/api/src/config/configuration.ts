export default () => ({
  app: {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '4000', 10),
    baseUrl: process.env.BASE_URL || 'http://localhost:4000'
  },
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/multiclient'
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET || 'dev_jwt_secret_change_me',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '15m',
    refreshSecret: process.env.REFRESH_TOKEN_SECRET || 'dev_refresh_secret_change_me',
    refreshExpiresIn: process.env.REFRESH_EXPIRES_IN || '30d'
  },
  email: {
    from: process.env.EMAIL_FROM || 'noreply@system.local',
    smtpHost: process.env.SMTP_HOST || '',
    smtpPort: parseInt(process.env.SMTP_PORT || '587', 10),
    smtpUser: process.env.SMTP_USER || '',
    smtpPass: process.env.SMTP_PASS || ''
  },
  redis: {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10)
  },
  files: {
    uploadDir: process.env.UPLOAD_DIR || 'uploads'
  }
});
