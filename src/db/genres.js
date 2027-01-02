import pool from "./db.js";

async function getAllGenres () {
    const {rows} = await pool.query("SELECT * FROM genres")
    return rows
}

async function checkGenreExists (id) {
    const SQL = "SELECT * FROM genres WHERE genre_id = $1"
    const {rows} = await pool.query(SQL, [id])
    return rows
}

export {getAllGenres, checkGenreExists}