const express = require('express')
const app = express()
const cors = require('cors')
require('dotenv').config({ quiet: true })
const bodyParser = require('body-parser')
const cookieParser = require('cookie-parser')
const userRouter = require('./routes/userRoutes')
const customerRouter = require('./routes/customerRoutes')
const destinationRouter = require('./routes/destinationRoutes')
const agentRouter = require('./routes/agentRoutes')
const bookingRouter = require('./routes/bookingRoutes')

// middlewares
const allowedOrigins = [
  process.env.LOCALHOST,
  process.env.DOMAIN,
  process.env.ADDITIONAL_DOMAIN,
  process.env.ADDITIONAL_DOMAIN2
]

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
)
app.use(express.json())
app.use(bodyParser.json())
app.use(cookieParser())

// Serve static files from uploads
app.use('/uploads', express.static('uploads'))

// routes
app.use('/', userRouter)
app.use('/customer', customerRouter)
app.use('/api/destinations', destinationRouter)
app.use('/api/agents', agentRouter)
app.use('/api/bookings', bookingRouter)

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to the Travel CRM Website API!'
  })
})

// 404 handler
app.use((req, res, next) => {
  const err = new Error(`Can't find ${req.originalUrl} on this server!`)
  err.status = 404
  next(err)
});

// global error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    status: 'Error',
    message: err.message || 'Internal Server Error'
  })
})

module.exports = app
