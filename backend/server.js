const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "mysql", // change if needed
    database: "event_system"
});

// DB CONNECT
db.connect(err => {
    if (err) {
        console.log("DB ERROR:", err.message);
        return;
    }
    console.log("MySQL Connected...");
});

// REGISTER
app.post("/register", (req, res) => {
    const { username, password } = req.body;

    console.log("Register:", username, password);

    db.query(
        "INSERT INTO users (username, password) VALUES (?, ?)",
        [username.trim(), password.trim()],
        (err, result) => {
            if (err) {
                console.log("REGISTER ERROR:", err);
                return res.send({ success: false });
            }
            console.log("User inserted:", result.insertId);
            res.send({ success: true });
        }
    );
});

// LOGIN
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    console.log("Login:", username, password);

    db.query(
        "SELECT * FROM users WHERE username=? AND password=?",
        [username.trim(), password.trim()],
        (err, result) => {

            console.log("Login Result:", result);

            if (result.length > 0)
                res.send({ success: true, user: result[0] });
            else
                res.send({ success: false });
        }
    );
});

// EVENT
app.post("/event", (req, res) => {
    const { user_id, name, email, phone, event_name, event_date } = req.body;

    console.log("Event:", req.body);

    db.query(
        "INSERT INTO events (user_id,name,email,phone,event_name,event_date) VALUES (?,?,?,?,?,?)",
        [user_id, name, email, phone, event_name, event_date],
        (err, result) => {
            if (err) {
                console.log("EVENT ERROR:", err);
                return res.send(err);
            }
            console.log("Event inserted:", result.insertId);
            res.send({ event_id: result.insertId });
        }
    );
});

// REQUIREMENTS
app.post("/requirements", (req, res) => {
    const { event_id, games, orchestra, mc, dance } = req.body;

    console.log("Requirements:", req.body);

    db.query(
        "INSERT INTO requirements (event_id,games,orchestra,mc,dance) VALUES (?,?,?,?,?)",
        [event_id, games, orchestra, mc, dance],
        (err) => {
            if (err) console.log("REQ ERROR:", err);
            res.send({ success: true });
        }
    );
});

// FOOD
app.post("/food", (req, res) => {
    const { event_id, food_type, tasting_date } = req.body;

    console.log("Food:", req.body);

    db.query(
        "INSERT INTO food (event_id,food_type,tasting_date) VALUES (?,?,?)",
        [event_id, food_type, tasting_date],
        (err) => {
            if (err) console.log("FOOD ERROR:", err);
            res.send({ success: true });
        }
    );
});
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, result) => {
        if (err) {
            console.log(err);
            return res.json([]);
        }
        res.json(result);
    });
});
app.get("/food", (req, res) => {
    db.query("SELECT * FROM food", (err, result) => {
        if (err) {
            console.log(err);
            return res.json([]);
        }
        res.json(result);
    });
});
app.get("/allEvents", (req, res) => {
    db.query("SELECT * FROM events", (err, result) => {
        if (err) {
            console.log(err);
            return res.json([]);
        }
        res.json(result);
    });
});
app.listen(5000, () => console.log("Server running on port 5000"));