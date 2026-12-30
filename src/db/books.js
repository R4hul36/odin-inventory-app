import pool from "./db.js"

async function getBooksAndAuthors (id) {
    const SQL = "SELECT book_id, title, published_year, author_name FROM books JOIN authors ON books.author_id = authors.author_id WHERE genre_id = $1"
    const {rows} = await pool.query(SQL, [id])
    console.log(rows)
}

export {getBooksAndAuthors}