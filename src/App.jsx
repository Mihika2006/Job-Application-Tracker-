// Anything that changes in UI is called state 
// Repetitive things can be made into components
//Components are to UI what functions are to programming.
import {useState} from "react";
import ApplicationCard from "./components/ApplicationCard";

function App(){
  // current value = showForm
  // function to update the value = setShowForm
  const [showForm , setShowForm] = useState(false); //we don't ant the form to be displayed initially
  const [company , setCompany] = useState("");
  const [role , setRole] = useState("");
  const [editingIndex , setEditingIndex] = useState(null);

  const [applications , setApplications] = useState([
    {company : "Google" , role : "Full stack intern"} , 
    {company : "Apple" , role : "SWE"}
  ]);

  function addApplication(e){
    e.preventDefault();

    //creating a new object to store the new application details
    const newApplication = {
      company : company ,
      role : role      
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

    setShowForm(false); //to hide the form after adding the application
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
    setShowForm(true);
}

  return (
    <div>
      <h1>Job Application Tracker</h1>

      <p>A platform to track all your job applications</p><br></br>

      <button onClick = {() => setShowForm(!showForm)}>Add Application</button><br></br>
      
      {/*Javascript is written in {} */}
      
      {showForm && <form onSubmit = {addApplication}>  
        {/*if showForm is true then display the form otherwise don't display it*/}
        
        <div>

          <h2>Add New Application</h2><br></br>
          <input 
                placeholder = "Company name" 
                type = "text"
                value = {company} 
                onChange = {e => setCompany(e.target.value)}>
          </input><br></br>
          
          <input 
                placeholder = "role" 
                type = "text"
                value = {role}
                onChange = {e => setRole(e.target.value)}>
          </input><br></br>

          <button type = "submit">Save</button>
        
        </div>
                  </form>
      }
      {
        applications.map((application , index) => (
          <ApplicationCard 
          key = {index}
          app = {application} 
          index = {index}
          deleteApplication = {deleteApplication}
          /*ApplicationCard, if someone clicks Delete, use this function.*/
          editApplication={editApplication}
          />
        ))
      }
      
    </div>
  );
}
export default App;