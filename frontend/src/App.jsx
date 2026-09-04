import { useState, useEffect } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    useNavigate
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddApplication from "./pages/AddApplication";
import "./App.css";

function AppContent() {

    const navigate = useNavigate();

    const [company, setCompany] = useState("");
    const [role, setRole] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("Applied");
    const [filter, setFilter] = useState("All");
    const [dateApplied, setDateApplied] = useState("");
    const [jobLink, setJobLink] = useState("");

    const [applications, setApplications] = useState([]);

    function addApplication(e) {

        e.preventDefault();

        if (company.trim() === "" || role.trim() === "") {
            alert("Company and Role are required.");
            return;
        }

        const applicationData = {
            company,
            role,
            status,
            dateApplied,
            jobLink
        };

        if (editingId !== null) {

            fetch(`http://localhost:5000/applications/${editingId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(applicationData)
            })
            .then(res => res.json())
            .then(updatedApplication => {

                setApplications(
                    applications.map(application =>
                        application.id === editingId
                            ? updatedApplication
                            : application
                    )
                );

                setEditingId(null);
                clearForm();
                navigate("/");

            });

        } else {

            fetch("http://localhost:5000/applications", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(applicationData)
            })
            .then(res => res.json())
            .then(data => {

                setApplications([...applications, data]);

                clearForm();
                navigate("/");

            });

        }
    }

    function clearForm() {

        setCompany("");
        setRole("");
        setStatus("Applied");
        setDateApplied("");
        setJobLink("");

    }

    function deleteApplication(id) {

        fetch(`http://localhost:5000/applications/${id}`, {
            method: "DELETE"
        })
        .then(res => res.json())
        .then(() => {

            setApplications(
                applications.filter(
                    application => application.id !== id
                )
            );

        });

    }

    function editApplication(id) {

        const application = applications.find(
            application => application.id === id
        );

        setCompany(application.company);
        setRole(application.role);
        setStatus(application.status);
        setDateApplied(application.dateApplied || "");
        setJobLink(application.jobLink || "");

        setEditingId(id);

        navigate("/add");

    }

    useEffect(() => {

        fetch("http://localhost:5000/applications")
            .then(res => res.json())
            .then(data => {
                setApplications(data);
            });

    }, []);

    return (

        <Routes>

            <Route
                path="/"
                element={
                    <Dashboard
                        applications={applications}
                        search={search}
                        setSearch={setSearch}
                        filter={filter}
                        setFilter={setFilter}
                        deleteApplication={deleteApplication}
                        editApplication={editApplication}
                    />
                }
            />

            <Route
                path="/add"
                element={
                    <AddApplication
                        company={company}
                        role={role}
                        status={status}
                        dateApplied={dateApplied}
                        jobLink={jobLink}
                        setCompany={setCompany}
                        setRole={setRole}
                        setStatus={setStatus}
                        setDateApplied={setDateApplied}
                        setJobLink={setJobLink}
                        addApplication={addApplication}
                        editingId={editingId}
                    />
                }
            />

        </Routes>

    );
}

function App() {

    return (

        <Router>
            <AppContent />
        </Router>

    );

}

export default App;