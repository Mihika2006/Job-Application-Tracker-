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

let applications = [
    {
        id: 1,
        company: "Google",
        role: "Frontend Intern",
        status: "Applied",
        dateApplied: "2026-08-01",
        jobLink: "https://careers.google.com"
    },
    {
        id: 2,
        company: "Microsoft",
        role: "Backend Intern",
        status: "Interview",
        dateApplied: "2026-08-04",
        jobLink: "https://careers.microsoft.com"
    }
];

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

    const newApplication = {
        id: applications.length + 1,
        ...req.body
    };

    applications.push(newApplication);

    res.status(201).json(newApplication);
});

app.delete("/applications/:id", (req, res) => {

    const id = Number(req.params.id);

    applications = applications.filter(
        application => application.id !== id
    );

    res.json({
        message: "Application deleted"
    });

});

app.put("/applications/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = applications.findIndex(
        application => application.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Application not found"
        });
    }

    applications[index] = {
        id: id,
        ...req.body
    };

    res.json(applications[index]);

});

//Listening means waiting for requests.
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});