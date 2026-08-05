const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

const files = [
  path.join(__dirname, "../../archive/EXP-TRAINS.json"),
  path.join(__dirname, "../../archive/PASS-TRAINS.json"),
  path.join(__dirname, "../../archive/SF-TRAINS.json")
];

function parseTimeField(val, backupVal) {
  let valStr = String(val).trim();
  if (["Source", "Destination", "source", "destination"].includes(valStr)) {
    valStr = String(backupVal).trim();
  }
  const parts = valStr.split(':');
  if (parts.length === 2) {
    return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}:00`;
  } else if (parts.length === 3) {
    return `${parts[0].padStart(2, '0')}:${parts[1].padStart(2, '0')}:${parts[2].padStart(2, '0')}`;
  }
  return "00:00:00";
}

function parseDistanceField(val) {
  const valStr = String(val).toLowerCase();
  const match = valStr.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
}

async function insertBatch(client, rows) {
  if (rows.length === 0) return;

  const columns = [
    'train_no', 'train_name', 'seq', 'station_code', 'station_name',
    'arrival_time', 'departure_time', 'distance', 'source_station',
    'source_station_name', 'destination_station', 'destination_station_name'
  ];

  const placeholders = [];
  const values = [];
  let idx = 1;

  for (const row of rows) {
    const rowPlaceholders = [];
    for (const col of columns) {
      rowPlaceholders.push(`$${idx++}`);
      values.push(row[col]);
    }
    placeholders.push(`(${rowPlaceholders.join(', ')})`);
  }

  const sql = `INSERT INTO train_schedule (${columns.join(', ')}) VALUES ${placeholders.join(', ')}`;
  await client.query(sql, values);
}

async function run() {
  console.log("Connecting to PostgreSQL...");
  const client = await pool.connect();
  
  try {
    console.log("Truncating existing train_schedule table...");
    await client.query("TRUNCATE TABLE train_schedule;");
    
    let totalTrains = 0;
    let totalStops = 0;
    let batch = [];
    const BATCH_SIZE = 1500; // 1500 rows * 12 columns = 18,000 parameters (well under Postgres' limit of 65,535 parameters)

    for (const filePath of files) {
      if (!fs.existsSync(filePath)) {
        console.warn(`Warning: File not found at ${filePath}`);
        continue;
      }
      
      console.log(`Loading file: ${path.basename(filePath)}...`);
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const trains = JSON.parse(fileContent);
      
      for (const train of trains) {
        totalTrains++;
        const trainNo = parseInt(train.trainNumber, 10);
        const trainName = train.trainName.trim();
        const routeStops = train.trainRoute || [];
        
        if (routeStops.length === 0) continue;
        
        const firstStop = routeStops[0];
        const lastStop = routeStops[routeStops.length - 1];
        
        const srcParts = firstStop.stationName.split(" - ");
        const srcCode = srcParts.length === 2 ? srcParts[1].trim() : "UNKNOWN";
        const srcName = srcParts.length === 2 ? srcParts[0].trim() : "UNKNOWN";
        
        const destParts = lastStop.stationName.split(" - ");
        const destCode = destParts.length === 2 ? destParts[1].trim() : "UNKNOWN";
        const destName = destParts.length === 2 ? destParts[0].trim() : "UNKNOWN";
        
        for (const stop of routeStops) {
          totalStops++;
          const seq = parseInt(stop.sno, 10);
          const parts = stop.stationName.split(" - ");
          const stName = parts.length === 2 ? parts[0].trim() : stop.stationName.trim();
          const stCode = parts.length === 2 ? parts[1].trim() : stop.stationName.trim();
          
          const arrTime = parseTimeField(stop.arrives, stop.departs);
          const depTime = parseTimeField(stop.departs, stop.arrives);
          const distance = parseDistanceField(stop.distance);
          
          batch.push({
            train_no: trainNo,
            train_name: trainName,
            seq: seq,
            station_code: stCode,
            station_name: stName,
            arrival_time: arrTime,
            departure_time: depTime,
            distance: String(distance), // stored as text in DB schema
            source_station: srcCode,
            source_station_name: srcName,
            destination_station: destCode,
            destination_station_name: destName
          });
          
          if (batch.length >= BATCH_SIZE) {
            await insertBatch(client, batch);
            batch = [];
          }
        }
      }
    }
    
    // Insert any remaining rows
    if (batch.length > 0) {
      await insertBatch(client, batch);
    }
    
    console.log("Database reload completed successfully!");
    console.log(`Total unique trains inserted: ${totalTrains}`);
    console.log(`Total stop sequences inserted: ${totalStops}`);
    
  } catch (err) {
    console.error("Migration failed:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

run();
