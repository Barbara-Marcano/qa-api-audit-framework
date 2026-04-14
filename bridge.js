const express = require('express');
const { Pool } = require('pg');
const { password } = require('pg/lib/defaults');
const app = express();

app.use(express.json());

// Configuramos la conexion a Postgres

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: process.env.DB_PASSWORD,
    port: 5432,
});

app.post('/query', async (req, res) => {
    try {
        const result = await pool.query(req.body.query);
        res.json(result.rows);
        console.log("Se ejecuto correctamente la query")
    } catch(err) {
        console.log("Error en la base de datos", err.message);
        res.status(500).send(err.message);
    }
});

app.listen(3000, () => {
  console.log('Puente QA activo en http://localhost:3000');
});