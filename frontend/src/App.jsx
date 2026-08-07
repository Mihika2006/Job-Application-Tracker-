// Anything that changes in UI is called state 
// Repetitive things can be made into components
//Components are to UI what functions are to programming.
// Props are used to pass data from parent component to child component
// Here App.jsx is the parent component and ApplicationCard.jsx  , Dashboard.jsx are the child components
import {useState} from "react";
import {BrowserRouter as Router , Routes , Route} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddApplication from "./pages/AddApplication";
import {useEffect} from "react";
import "./App.css";

function App(){
  // current value = showForm
  // function to update the value = setShowForm
  
  const [company , setCompany] = useState("");
  const [role , setRole] = useState("");
  const [editingIndex , setEditingIndex] = useState(null);
  const [search , setSearch] = useState("");
  const [status , setStatus] = useState("Applied");
  const [filter, setFilter] = useState("All");
  const [dateApplied, setDateApplied] = useState("");
  const [jobLink, setJobLink] = useState("");
  const [message, setMessage] = useState("");

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("applications");

    return saved ? JSON.parse(saved) : [
        { company: "Google", role: "Full Stack Intern", status: "Applied" },
        { company: "Apple", role: "SWE", status: "Interview" }
    ];
});

  function addApplication(e){
    e.preventDefault();

    if(company.trim() === "" || role.trim() === ""){
        alert("Company and Role are required.");
        return;
    }
    
    //creating a new object to store the new application details
    const newApplication = {
    company,
    role,
    status,
    dateApplied,
    jobLink
    };

    // ... spread operator :  used to open array and put all its items at that place
    if (editingIndex !== null) {
      const updated = [...applications];
      updated[editingIndex] = newApplication;
      setApplications(updated);
      setEditingIndex(null);
    } 
    else {
      setApplications([
          ...applications,
          newApplication
      ]);
    }

    setCompany("");
    setRole("");
    setStatus("Applied");
    setDateApplied("");
    setJobLink("");
  }
  
  function deleteApplication(index){
    const updatedApplications = applications.filter(
      (_ , i) => i!== index
    );
    setApplications(updatedApplications);
  }

  function editApplication(index) {
    setCompany(applications[index].company);
    setRole(applications[index].role);
    setEditingIndex(index);
    
}

useEffect(() => {

    fetch("http://localhost:5000/api")
        .then(response => response.json())
        .then(data => {

          setMessage(data.message);

        });

}, []);

  return (
<><h2>{message}</h2>
    <Router>
        <Routes>
            <Route
              path="/"
              element={
              <Dashboard
                applications={applications}
                search = {search}
                setSearch = {setSearch}
                filter = {filter}
                setFilter = {setFilter}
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
                addApplication={addApplication}
                setCompany={setCompany}
                setRole={setRole}
                status={status}
                setStatus={setStatus}
                dateApplied={dateApplied}
                setDateApplied={setDateApplied}
                jobLink={jobLink}
                setJobLink={setJobLink}
              />
              }
            />
        </Routes>
    </Router>
    </>
  );
}
export default App;