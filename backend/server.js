// const express = require('express');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// require('dotenv').config();
// const db = require('./config/db'); // Ensure DB connection is established

// const app = express();
// const PORT = process.env.PORT || 5000;

// // ------------------- ROUTE IMPORTS -------------------
// const candidateRoutes = require('./routes/candidateRoutes');
// const jobRoutes = require('./routes/jobRoutes');
// const appointmentRoutes = require('./routes/appointmentRoutes');
// const conversationRoutes = require('./routes/conversationRoutes');

// // ------------------- MIDDLEWARES ---------------------
// app.use(cors());
// app.use(bodyParser.json());

// // ------------------- ROUTE BINDINGS ------------------
// app.use('/api/candidates', candidateRoutes);
// app.use('/api/jobs', jobRoutes);
// app.use('/api/appointments', appointmentRoutes);
// app.use('/api/conversations', conversationRoutes);

// // ------------------- ROOT ROUTE ----------------------
// app.get('/', (req, res) => {
//   res.send('🎙️ Voice Agent API is running');
// });

// // ------------------- SERVER LISTEN -------------------
// app.listen(PORT, () => {
//   console.log(` Server running on http://localhost:${PORT}`);
// });


const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const db = require('./config/db'); // Ensure DB connection is established
const fs = require('fs');
const mysql = require('mysql2');

const app = express();
const PORT = process.env.PORT || 5000;

// ------------------- ROUTE IMPORTS -------------------
const candidateRoutes = require('./routes/candidateRoutes');
const jobRoutes = require('./routes/jobRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const conversationRoutes = require('./routes/conversationRoutes');

// ------------------- MIDDLEWARES ---------------------
app.use(cors());
app.use(bodyParser.json());

// ------------------- ROUTE BINDINGS ------------------
app.use('/api/candidates', candidateRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/conversations', conversationRoutes);

// ------------------- ROOT ROUTE ----------------------
app.get('/', (req, res) => {
  res.send('🎙️ Voice Agent API is running');
});

// ------------------- INITIALIZE DATABASE SCHEMA -------------------
// Connect to the database and execute the schema.sql file on app start
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  multipleStatements: true,
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err.stack);
    return;
  }
  console.log('Connected to the database.');

  // Read and execute the schema.sql file to create tables
  const schema = fs.readFileSync('database/schema.sql', 'utf8');

  connection.query(schema, (err, results) => {
    if (err) {
      console.error('Error executing schema.sql:', err.stack);
    } else {
      console.log('Schema executed successfully.');
    }
  });
});

// ------------------- SERVER LISTEN -------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
