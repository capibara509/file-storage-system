const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const pg = require('pg');
const dotenv = require('dotenv');

 

const app = express();
const PORT = process.env.PORT || 3000;


//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//postgres
const pool = new pg.Pool({
host:process.env.DB_HOST || 'localhost',
port:process.env.DB_PORT || 5432,
user:process.env.DB_USER || 'base',
database:process.env.DB_USER || 'usuario',
password:process.env.DB_PASSWORD || '2020',

});


//multer

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + '-' +  Math.round(Math.random() * 1E9) + '-' + file.originalname;
        cb (null, uniqueName);
    }
});

const uploads = multer({ storage: storage, limits: { fileSize: 50 * 1024 * 1024 } }); //50mb 


const initDB = async () => {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS archivos (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        ruta VARCHAR(500) NOT NULL,
        tipo VARCHAR(100),
        tamano BIGINT,
        dispositivo VARCHAR(255),
        metadata JSONB,
        fecha_subida TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    try {
      await pool.query(createTableQuery);
      console.log('✅ Tabla "archivos" lista');
    } catch (err) {
      console.error('❌ Error creando tabla:', err);
    }
  };