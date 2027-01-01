import pool from "./db.js"

async function getBooks (id) {
    const SQL = "SELECT book_id, genre_id, title, published_year, author_name FROM books JOIN authors ON books.author_id = authors.author_id WHERE genre_id = $1"
    const {rows} = await pool.query(SQL, [id])
    return rows
}

async function deleteBookFromDb (bookId) {
    const SQL= "DELETE FROM books WHERE book_id = $1"
    await pool.query(SQL, [bookId])
}

export {getBooks, deleteBookFromDb}