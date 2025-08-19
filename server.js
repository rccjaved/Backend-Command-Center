// server.js
const express      = require('express')
const bodyParser   = require('body-parser')
const cors         = require('cors')
const cookieParser = require('cookie-parser')
require('dotenv').config()

const app = express()

// ── Middleware ────────────────────────────────────────────────────────────────

// define a whitelist of allowed origins
const whitelist = [
  'http://localhost:3000',
  'http://localhost:5173',
  'http://127.0.0.1:5500',        // your static server
  'http://192.168.100.80:3000',   // remote hitting your React admin
  'http://192.168.100.80:5173',    // remote hitting your other front-end
  'http://192.168.100.80:5000',
]


// app.use(cors({
//   origin:      'http://localhost:3000',
//   credentials: true,          
// }))

app.use(cors({
  origin: function(origin, callback) {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true)
    if (whitelist.includes(origin)) {
      return callback(null, true)
    }
    callback(new Error('Not allowed by CORS: ' + origin))
  },
  credentials: true
}))

app.use(bodyParser.json())
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Mobile/Public APIs ───────────────────────────────────────────────────────
// app.use('/api/auth',      require('./routes/auth'))
// app.use('/api/ticket',    require('./routes/ticket'))
// app.use('/api/hospitals', require('./routes/hospital'))
// app.use('/api/services',  require('./routes/service'))
// app.use('/api',           require('./routes/appointments'))

app.use('/api/cases', require('./routes/commandcenterRoutes'));
app.use("/api/teams", require("./routes/commandcenterRoutes"));
app.use("/api/alerts", require("./routes/commandcenterRoutes"));
app.use("/api/regions", require("./routes/commandcenterRoutes"));

// ── Dashboard/Admin APIs ────────────────────────────────────────────────────
// Mount your dashboard‐auth under its own sub-path:
app.use('/api/dashboard/auth',      require('./routes/authRoutes'))
// // Mount your cases under a parallel sub-path:
app.use('/api/dashboard/cases', require('./routes/dashboard/caseRoutes'))
// // Mount your cases rejection under a parallel sub-path:
app.use('/api/dashboard/rejections', require('./routes/dashboard/rejectionRoutes'))

app.use("/api/dashboard/rejections/reasons", require("./routes/dashboard/rejectionReasonsRoutes"));

// // Mount your cases rejection under a parallel sub-path:
app.use('/api/dashboard/alerts', require('./routes/dashboard/alertRoutes'))
// // Mount your cases rejection under a parallel sub-path:
app.use('/api/dashboard/teams', require('./routes/dashboard/teamRoutes'))
app.use('/api/dashboard/team-events', require('./routes/dashboard/teamEventsRoutes'));

// // Mount your cases rejection under a parallel sub-path:
app.use('/api/dashboard/systems', require('./routes/dashboard/systemEventsRoutes'))
// // Mount your offices under a parallel sub-path:
app.use('/api/dashboard/offices', require('./routes/dashboard/officesRoutes'))
// // Mount your offices under a parallel sub-path:
app.use('/api/dashboard/pending', require('./routes/dashboard/pendingRoutes'))
// // Mount your Current Request under a parallel sub-path:
app.use('/api/dashboard/current', require('./routes/dashboard/currentRoutes'));

// // Mount your user management under a parallel sub-path:
app.use('/api/dashboard/users', require('./routes/dashboard/userRoutes'))

// ── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
