import { Client } from "pg";

const SQL = `
CREATE TABLE IF NOT EXISTS authors (
    author_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    author_name VARCHAR (255) NOT NULL
);

CREATE TABLE IF NOT EXISTS genres (
    genre_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    genre_name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS books (
    book_id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    title VARCHAR (255) NOT NULL,
    published_year INTEGER NOT NULL,
    author_id INTEGER NOT NULL REFERENCES authors (author_id),
    genre_id INTEGER NOT NULL REFERENCES genres (genre_id)
);

INSERT INTO authors (author_name)
VALUES ('Agatha Christie'), ('Arthur Conan Doyle'),
       ('Gillian Flynn'), ('Daphne du Maurier'),  
       ('Mary Shelley'), ('H.G. Wells'),          
       ('Frank Herbert'), ('Issac Asimov'),        
       ('Stephen King'), ('Bram Stoker');         

INSERT INTO genres (genre_name)
VALUES ('Mystery') , ('Sci-fi'), ('horror');   

INSERT INTO books (title, published_year, author_id, genre_id)
VALUES ('The Hound of Baskerville', 1902, 2, 1),       
       ('And Then There Were None', 1939, 1, 1),
       ('Gone Girl', 2012, 3, 1),
       ('Rebecca', 1938, 4, 1),
       ('The Murder of Roger Ackroyd', 1926, 1, 1),
       ('Frankenstein', 1818, 5, 2),
       ('The Time Machine', 1895, 6, 2),
       ('Dune', 1965, 7, 2),
       ('Foundation', 1952, 8, 2),
       ('It', 1986, 9, 3),
       ('The Shining', 1977, 9, 3),
       ('Dracula', 1897, 10, 3);
`;

async function main () {
    console.log('seeding...')
    const client = new Client({
        connectionString: process.env.DATABASE_URL,
    })
    // console.log(process.env.DATABASE_URL)
    await client.connect()
    await client.query(SQL)
    await client.end()
    console.log('end')
    
}

main()