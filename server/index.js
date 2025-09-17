// server/index.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();

/* ----------------------------- Middleware ----------------------------- */
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Ensure upload dir exists (for photos)
fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
const upload = multer({ dest: path.join(__dirname, 'uploads') });

/* -------------------------------- MySQL -------------------------------- */
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'eris',
  waitForConnections: true,
  connectionLimit: 10,
});

/* ------------------------------- Helpers ------------------------------- */
function allowOnly(obj, keys) {
  const out = {};
  for (const k of keys) if (Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k];
  return out;
}
function toInt(v, d = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}
function toBit(v) {
  return v ? 1 : 0; // store booleans as TINYINT(1)
}

/* -------------------------------- Health -------------------------------- */
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api/dbping', async (_req, res, next) => {
  try {
    const [r] = await pool.query('SELECT 1 AS ok');
    res.json(r[0]);
  } catch (e) { next(e); }
});

/* ------------------------ AssessmentProfile CRUD ------------------------ */
// List latest profiles (trimmed columns for list view)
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

// Get full profile (+ details + photos)
app.get('/api/AssessmentProfile/:id', async (req, res, next) => {
  try {
    const id = toInt(req.params.id, 0);
    if (!id) return res.status(400).json({ error: 'bad_id' });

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

// Create profile
// - Accepts optional Date / DateIncidentReported (falls back to NOW())
// - Accepts RecorderName
// - Optionally upserts some details if included alongside the profile
app.post('/api/AssessmentProfile', async (req, res) => {
  try {
    const body = req.body || {};

    // Allowed top-level columns
    const allowed = allowOnly(body, [
      'District', 'County', 'Route', 'PostMile',
      'Latitude', 'Longitude', 'RecorderName'
    ]);

    // Normalize types
    if ('PostMile' in allowed) allowed.PostMile = toInt(allowed.PostMile, 0);

    // Optional client-provided dates
    const date = body.Date ? new Date(body.Date) : null;
    const dateReported = body.DateIncidentReported ? new Date(body.DateIncidentReported) : null;

    const [r] = await pool.query(
      'INSERT INTO `AssessmentProfile` SET ?, `Date`=COALESCE(?, NOW()), `DateIncidentReported`=COALESCE(?, NOW())',
      [allowed, date, dateReported]
    );
    const id = r.insertId;

    // Convenience: if details fields were included, upsert them too
    const maybeDetails = allowOnly(body, [
      // Highway Status
      'IsHighwayOpen','IsLaneClosed','IsShoulderClosed',
      'ClosedLanes','OpenedLanesCount',
      // Incident type (store as JSON for multi-select)
      'IncidentType',
      // Other
      'Observations','RoadwayEncroachedLength','RoadwayEncroachedWidth',
      'IsDry','IsMoist','IsWet','IsFlowingWater'
    ]);
    if (Object.keys(maybeDetails).length) {
      if ('IsHighwayOpen' in maybeDetails)   maybeDetails.IsHighwayOpen   = toBit(maybeDetails.IsHighwayOpen);
      if ('IsLaneClosed' in maybeDetails)    maybeDetails.IsLaneClosed    = toBit(maybeDetails.IsLaneClosed);
      if ('IsShoulderClosed' in maybeDetails)maybeDetails.IsShoulderClosed= toBit(maybeDetails.IsShoulderClosed);
      if ('ClosedLanes' in maybeDetails)     maybeDetails.ClosedLanes     = toInt(maybeDetails.ClosedLanes, 0);
      if ('OpenedLanesCount' in maybeDetails)maybeDetails.OpenedLanesCount= toInt(maybeDetails.OpenedLanesCount, 0);
      if ('RoadwayEncroachedLength' in maybeDetails) maybeDetails.RoadwayEncroachedLength = toInt(maybeDetails.RoadwayEncroachedLength, 0);
      if ('RoadwayEncroachedWidth'  in maybeDetails) maybeDetails.RoadwayEncroachedWidth  = toInt(maybeDetails.RoadwayEncroachedWidth,  0);
      if ('IsDry' in maybeDetails)            maybeDetails.IsDry            = toBit(maybeDetails.IsDry);
      if ('IsMoist' in maybeDetails)          maybeDetails.IsMoist          = toBit(maybeDetails.IsMoist);
      if ('IsWet' in maybeDetails)            maybeDetails.IsWet            = toBit(maybeDetails.IsWet);
      if ('IsFlowingWater' in maybeDetails)   maybeDetails.IsFlowingWater   = toBit(maybeDetails.IsFlowingWater);
      if ('IncidentType' in maybeDetails) {
        try { maybeDetails.IncidentType = JSON.stringify(maybeDetails.IncidentType ?? []); }
        catch { maybeDetails.IncidentType = '[]'; }
      }

      maybeDetails.AssessmentID = id;

      // Requires UNIQUE KEY on AssessmentDetails.AssessmentID
      await pool.query(
        'INSERT INTO `AssessmentDetails` SET ? ON DUPLICATE KEY UPDATE ?',
        [maybeDetails, maybeDetails]
      );
    }

    res.status(201).json({ AssessmentID: id });
  } catch (e) {
    console.error('INSERT AssessmentProfile failed:', e.code, e.sqlMessage);
    res.status(500).json({ error: 'server_error', code: e.code, message: e.sqlMessage });
  }
});

/* ------------------- AssessmentDetails explicit upsert ------------------- */
app.get('/api/AssessmentProfile/:id/details', async (req, res, next) => {
  try {
    const id = toInt(req.params.id, 0);
    if (!id) return res.status(400).json({ error: 'bad_id' });

    const [rows] = await pool.query(
      'SELECT * FROM `AssessmentDetails` WHERE `AssessmentID`=?',
      [id]
    );
    res.json(rows[0] || null);
  } catch (e) { next(e); }
});

app.post('/api/AssessmentProfile/:id/details', async (req, res) => {
  try {
    const id = toInt(req.params.id, 0);
    if (!id) return res.status(400).json({ error: 'bad_id' });

    const body = req.body || {};
const allowedKeys = new Set([
  // Highway Status
  'IsHighwayOpen','IsLaneClosed','IsShoulderClosed','ClosedLanes','OneWayClosed','TwoWayClosed',

  // Slope / Landslide Status
  'IncidentType','IsFall','IsTopple','IsSlide','IsSpread','IsFlow','IsCompound',
  'IsAdvancing','IsRetrogressing','IsEnlarging','IsWidening','IsMoving','IsConfined',

  // Pavement / Ground Status
  'HasPavementGroundCracks','CrackLengthFt','HorizontalDispIn','VerticalDispIn',
  'CrackDepthIn','SettlementIn','BulgeIn','IndentedByRocks',

  // Material
  'IsRock','IsBedding','IsJoints','IsFractures','IsSoil',
  'ClayPercent','SiltPercent','SandPercent','GravelPercent',

  // Vegetation on Slope / Water Content
  'TreesCoveragePct','ShrubsCoveragePct','GroundcoverCoveragePct',
  'IsDry','IsMoist','IsWet','IsFlowing','IsSeep','IsSpring',

  // Water / Drainage
  'CloggedInlet','CompromisedDrains','SurfaceRunoff','TorrentSurgeFlood',
  'ImpactedAdjacentUtilities','ImpactedAdjacentProperties','ImpactedAdjacentStructures',

  // Measurements
'SlopeHeightFt','OriginalSlopeDegA','LandslideWidthFt','LandslideLengthFt',
'MainScarpHeightFt','LandslideSlopeDegB','RoadwayEncroachedLength','RoadwayEncroachedWidth',

  // Misc
  'Observations',
  //
  'OpenHighwayTraffic',
'OpenHighwayShoulder',
'CloseHighwayOne',
'CloseHighwayBoth',
'RemoveLandslideDebris',
'PlaceKRailOrFence',
'CoverSlopeWithPlastic',
'DivertSurfaceRunoff',
'RemoveCulvertBlockage',
//immetdiate actions pt2
// Add to allowedKeys Set
'DewaterWithPumpTrench',
'DewaterWithHorizontalDrains',
'ConstructTemporaryShoring',
'ButtressToeOfLandslide',
'PlaceRockSlopeProtection',
'RoutineVisualMonitor',
'ReconstructSlopeOriginal',
'ReconstructSlopeGeosynthetics',
// Follow-up Actions (P1)
'OpenHighwayTrafficFU','OpenHighwayShoulderFU','DewaterWithHorizontalDrainsFU',
'ConstructTemporaryShoringFU','ButtressToeFU','PlaceRockSlopeProtectionFU',
'RoutineVisualMonitorFU','ReconstructSlopeOriginalFU','FollowUpCount',
// Follow-up Actions P2
'IsReconstructSlopeWithGeosynthetics',
'IsRepairCulvertOrDrainagePipe',
'IsInstallErosionControlByLandscape',
'IsSurveySiteByDistrictSurvey',
'IsPerformGeologicalMapping',
'IsPerformSubsurfaceExploration',
'IsPerformDetailedDesignAndPlans',
]);

    const payload = { AssessmentID: id };
    for (const [k, v] of Object.entries(body)) {
      if (!allowedKeys.has(k)) continue;

      if (k === 'IncidentType') {
        try { payload.IncidentType = JSON.stringify(v ?? []); } catch { payload.IncidentType = '[]'; }
      } else if (k.startsWith('Is')) {
        payload[k] = toBit(v);
      } else if (/(Lanes|Length|Width|Count)$/i.test(k)) {
        payload[k] = toInt(v, 0);
      } else if(/(Lanes|Length|Width|Count|Ft|Deg)$/i.test(k)) {
         payload[k] = toInt(v, 0);
      }
      else if (typeof v === 'boolean') {
  payload[k] = toBit(v);
}
    
      else if (k.startsWith('Is') || [
  'OpenHighwayTraffic','OpenHighwayShoulder','CloseHighwayOne','CloseHighwayBoth',
  'RemoveLandslideDebris','PlaceKRailOrFence','CoverSlopeWithPlastic',
  'DivertSurfaceRunoff','RemoveCulvertBlockage',
  // part 2
  'DewaterWithPumpTrench','DewaterWithHorizontalDrains','ConstructTemporaryShoring',
  'ButtressToeOfLandslide','PlaceRockSlopeProtection','RoutineVisualMonitor',
  'ReconstructSlopeOriginal','ReconstructSlopeGeosynthetics'
].includes(k)) {
  payload[k] = toBit(v);
}
      else {
        payload[k] = v;
      }
    }

    if (Object.keys(payload).length <= 1) { // only AssessmentID present
      return res.status(400).json({ error: 'no_valid_fields' });
    }

    const [r] = await pool.query(
      'INSERT INTO `AssessmentDetails` SET ? ON DUPLICATE KEY UPDATE ?',
      [payload, payload]
    );

    res.status(201).json({ ok: true, upserted: true, insertId: r.insertId || null });
  } catch (e) {
    console.error('UPSERT AssessmentDetails failed:', e.code, e.sqlMessage);
    res.status(500).json({ error: 'server_error', code: e.code, message: e.sqlMessage });
  }
});

/* -------------------------------- Photos -------------------------------- */
app.post('/api/AssessmentProfile/:id/photos', upload.single('file'), async (req, res, next) => {
  try {
    const id = toInt(req.params.id, 0);
    if (!id) return res.status(400).json({ error: 'bad_id' });

    const fp = req.file?.path || null;
    await pool.query(
      'INSERT INTO `Photo` (`AssessmentID`,`FilePath`) VALUES (?,?)',
      [id, fp]
    );
    res.status(201).json({ ok: true, file: fp ? path.basename(fp) : null });
  } catch (e) { next(e); }
});

/* ------------------------------ Error handler --------------------------- */
app.use((err, _req, res, _next) => {
  console.error('[SERVER ERROR]', err);
  res.status(500).json({ error: 'server_error' });
});

/* --------------------------------- Listen -------------------------------- */
const port = Number(process.env.PORT || 8080);
app.listen(port, '0.0.0.0', () => {
  console.log(`ERIS API listening on :${port}`);
});
