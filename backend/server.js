const express = require("express");
const cors = require("cors");
const db = require("./db");

//express() is a function which created express application 
//so we need to store it inside a variable
//Entire backend server 
const app = express();

app.use(cors());

//this creates a middleware which allows 
// cross origin requests from frontend to backend
app.use(express.json());

const PORT = 5000;

/*app: The backend web server
.get: HTTP method to fetch/read data
/applications: The specific website URL path
(req, res) =>: Action function triggered by visits
req: Client data (Request incoming)
res: Server data (Response outgoing)*/

app.get("/applications", (req, res) => {
    const sql = "SELECT * FROM applications";
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        res.json(results);
    });
});

app.post("/applications", (req, res) => {
    const { company, role, status, dateApplied, jobLink } = req.body;
    const sql = `
        INSERT INTO applications
        (company, role, status, date_applied, job_link)
        VALUES (?, ?, ?, ?, ?)
    `;
    db.query(
        sql,
        [company, role, status, dateApplied, jobLink],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Database error"
                });
            }
            res.status(201).json({
                id: result.insertId,
                company,
                role,
                status,
                dateApplied,
                jobLink
            });
        }
    );
});

app.delete("/applications/:id", (req, res) => {
    const id = Number(req.params.id);
    const sql = "DELETE FROM applications WHERE id = ?";
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Application not found"
            });
        }
        res.json({
            message: "Application deleted successfully"
        });
    });
});

app.put("/applications/:id", (req, res) => {
    const id = Number(req.params.id);
    const { company, role, status, dateApplied, jobLink } = req.body;
    const sql = `
        UPDATE applications
        SET company = ?,
            role = ?,
            status = ?,
            date_applied = ?,
            job_link = ?
        WHERE id = ?
    `;
    db.query(
        sql,
        [company, role, status, dateApplied, jobLink, id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    message: "Database error"
                });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Application not found"
                });
            }
            res.json({
                id,
                company,
                role,
                status,
                dateApplied,
                jobLink
            });
        }
    );
});

//Listening means waiting for requests.
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
