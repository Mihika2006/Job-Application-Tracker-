const express = require("express");
// without cors , browser will block the request

//express() is a function which created express application 
//so we need to store it inside a variable
//Entire backend server 
const app = express();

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

// GET all applications
/*app: The backend web server
.get: HTTP method to fetch/read data
/applications: The specific website URL path
(req, res) =>: Action function triggered by visits
req: Client data (Request incoming)
res: Server data (Response outgoing)*/
app.get("/applications", (req, res) => {

    res.json(applications);

});

//Listening means waiting for requests.
app.listen(PORT, () => {

    console.log(`Server running on ${PORT}`);

});