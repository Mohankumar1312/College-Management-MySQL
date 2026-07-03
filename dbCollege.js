const mysql = require('mysql');

// 1. Establish a single connection instance to the college database
var connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'mysql',
    database: 'college'
});

// 2. Open the connection ONLY ONCE
connection.connect(function(err) {
    if (err) throw err;
    console.log("Connected to MySQL college database!");

    // --- CREATE TABLES ---
    connection.query('CREATE TABLE IF NOT EXISTS faculty (fid int, fname varchar(255), department varchar(100), salary int);', function(err, result) {
        if (err) throw err;
        console.log("Faculty table checked/created.");
    });

    connection.query('CREATE TABLE IF NOT EXISTS library (bid int, bname varchar(255), student_id int, issue_date varchar(20));', function(err, result) {
        if (err) throw err;
        console.log("Library table checked/created.");
    });

    connection.query('CREATE TABLE IF NOT EXISTS marks (sid int, sname varchar(255), subject varchar(100), score int);', function(err, result) {
        if (err) throw err;
        console.log("Marks table checked/created.");
    });


    // --- INSERT DATA ---
    connection.query(`INSERT INTO faculty (fid, fname, department, salary) VALUES (1, 'Prof. Alan', 'Computer Science', 75000), (2, 'Prof. Emma', 'Mathematics', 72000), (3, 'Prof. John', 'Physics', 68000);`, function(err, result) {
        if (err) throw err;
        console.log("Faculty Inserted:", result);
    });

    connection.query(`INSERT INTO library (bid, bname, student_id, issue_date) VALUES (101, 'Introduction to Algorithms', 501, '2026-03-01'), (102, 'Calculus Vol 1', 502, '2026-03-02'), (103, 'Quantum Physics', 503, '2026-03-03');`, function(err, result) {
        if (err) throw err;
        console.log("Library Records Inserted:", result);
    });

    connection.query(`INSERT INTO marks (sid, sname, subject, score) VALUES (501, 'Alice Smith', 'Data Structures', 92), (502, 'Bob Jones', 'Linear Algebra', 85), (503, 'Charlie Brown', 'Mechanics', 78);`, function(err, result) {
        if (err) throw err;
        console.log("Marks Inserted:", result);
    });

    /*
    // --- EXECUTING DELETIONS ---
    connection.query('DELETE from faculty where fid = 1;', function(err, result, fields) {
        if (err) throw err;
        console.log("--- Faculty Delete Status ---");
        console.table(result); 
    });

    connection.query('DELETE from library where bid = 101;', function(err, result, fields) {
        if (err) throw err;
        console.log("--- Library Delete Status ---");
        console.table(result); 
    });

    connection.query('DELETE from marks where sid = 501;', function(err, result, fields) {
        if (err) throw err;
        console.log("--- Marks Delete Status ---");
        console.table(result); 
    });

*/
    // --- FETCHING & DISPLAYING FINAL TABLES ---
    connection.query('SELECT * FROM faculty', function(err, rows) {
        if (err) throw err;
        console.log("=== FACULTY ===");
        console.table(rows); 
    });

    connection.query('SELECT * FROM library', function(err, rows) {
        if (err) throw err;
        console.log("\n=== LIBRARY ===");
        console.table(rows);
    });

    connection.query('SELECT * FROM marks', function(err, rows) {
        if (err) throw err;
        console.log("\n=== MARKS ===");
        console.table(rows);
        
        // connection.end() is removed here to keep it open
    });
    
});

module.exports = connection;
