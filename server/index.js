// server/index.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const multer = require('multer');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Ensure upload dir exists (for photos)
fs.mkdirSync('uploads', { recursive: true });
const upload = multer({ dest: 'uploads/' });

// ---------- MySQL ----------
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'eris',
  waitForConnections: true,
  connectionLimit: 10,
});

// ---------- Helpers ----------
function allowOnly(obj, keys) {
  const out = {};
  for (const k of keys) if (k in obj) out[k] = obj[k];
  return out;
}

// ---------- Health ----------
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/dbping', async (_req, res, next) => {
  try {
    const [r] = await pool.query('SELECT 1 AS ok');
    res.json(r[0]);
  } catch (e) { next(e); }
});

// ---------- AssessmentProfile ----------
app.get('/api/AssessmentProfile', async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      'SELECT `AssessmentID`,`Date`,`District`,`County`,`Route`,`PostMile` ' +
      'FROM `AssessmentProfile` ' +
      'ORDER BY `Date` DESC ' +
      'LIMIT 200'
    );
    res.json(rows);
  } catch (e) {
    console.error('AssessmentProfile query failed:', e.code, e.sqlMessage);
    next(e);
  }
});

app.get('/api/AssessmentProfile/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const [[profile]] = await pool.query(
      'SELECT * FROM `AssessmentProfile` WHERE `AssessmentID`=?',
      [id]
    );
    if (!profile) return res.sendStatus(404);

    const [details] = await pool.query(
      'SELECT * FROM `AssessmentDetails` WHERE `AssessmentID`=?',
      [id]
    );
    const [photos] = await pool.query(
      'SELECT * FROM `Photo` WHERE `AssessmentID`=?',
      [id]
    );

    res.json({ profile, details, photos });
  } catch (e) { next(e); }
});

// Create profile (server sets Date columns with NOW())
app.post('/api/AssessmentProfile', async (req, res, next) => {
  try {
    const body = req.body || {};
    // Allow only known columns for safety
    const allowed = allowOnly(body, [
      'District','County','Route','PostMile','Latitude','Longitude'
    ]);
    const [r] = await pool.query(
      'INSERT INTO `AssessmentProfile` SET ?, `Date`=NOW(), `DateIncidentReported`=NOW()',
      [allowed]
    );
    res.status(201).json({ AssessmentID: r.insertId });
  } catch (e) {
    console.error('INSERT AssessmentProfile failed:', e.code, e.sqlMessage);
    next(e);
  }
});

// ---------- AssessmentDetails (upsert) ----------
app.get('/api/AssessmentProfile/:id/details', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const [rows] = await pool.query(
      'SELECT * FROM `AssessmentDetails` WHERE `AssessmentID`=?',
      [id]
    );
    res.json(rows[0] || null);
  } catch (e) { next(e); }
});

app.post('/api/AssessmentProfile/:id/details', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const body = req.body || {};

    // Only accept columns that exist in AssessmentDetails
    const allowedKeys = new Set([
      // Highway Status
      'IsHighwayOpen','IsLaneClosed','IsShoulderClosed',
      'ClosedLanes','OpenedLanesCount',
      // Incident type flags (add as you implement)
      'IsFall','IsTopple','IsSlide','IsFlow','IsSpread','IsCompound',
      // Other fields you capture
      'Observations','RoadwayEncroachedLength','RoadwayEncroachedWidth',
      'IsDry','IsMoist','IsWet','IsFlowingWater'
    ]);

    const payload = {};
    for (const [k, v] of Object.entries(body)) {
      if (allowedKeys.has(k)) payload[k] = v;
    }
    if (Object.keys(payload).length === 0) {
      return res.status(400).json({ error: 'no_valid_fields' });
    }

    const [exists] = await pool.query(
      'SELECT `AssessmentDetailsID` FROM `AssessmentDetails` WHERE `AssessmentID`=?',
      [id]
    );

    if (exists.length) {
      const [r] = await pool.query(
        'UPDATE `AssessmentDetails` SET ? WHERE `AssessmentID`=?',
        [payload, id]
      );
      res.json({ ok: true, updated: r.affectedRows });
    } else {
      payload.AssessmentID = id;
      const [r] = await pool.query(
        'INSERT INTO `AssessmentDetails` SET ?',
        [payload]
      );
      res.status(201).json({ ok: true, AssessmentDetailsID: r.insertId });
    }
  } catch (e) {
    console.error('UPSERT AssessmentDetails failed:', e.code, e.sqlMessage);
    next(e);
  }
});

// ---------- Photos ----------
app.post('/api/AssessmentProfile/:id/photos', upload.single('file'), async (req, res, next) => {
  try {
    await pool.query(
      'INSERT INTO `Photo` (`AssessmentID`,`FilePath`) VALUES (?,?)',
      [req.params.id, req.file?.path || null]
    );
    res.status(201).json({ ok: true });
  } catch (e) { next(e); }
});

// ---------- Errors ----------
app.use((err, _req, res, _next) => {
  console.error('[SERVER ERROR]', err);
  res.status(500).json({ error: 'server_error' });
});

// ---------- Listen ----------
const port = Number(process.env.PORT || 8080);
app.listen(port, '0.0.0.0', () => {
  console.log(`ERIS API listening on :${port}`);
});
