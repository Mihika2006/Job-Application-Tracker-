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
  const [dateApplied , setDateApplied] = useState("");

  const applications = [{company : "Google" , role : "Full stack intern"} , {company : "Apple" , role : "SWE"}]
  return (
    <div>
      <h1>Job Application Tracker</h1>

      <p>A platform to track all your job applications</p><br></br>

      <button onClick = {() => setShowForm(!showForm)}>Add Application</button><br></br>
      {/*Javascript is written in {} */}
      {showForm && <form>  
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
         
          <input 
                placeholder = "Application Date" 
                type = "date"
                value = {dateApplied}
                onChange = {e => setDateApplied(e.target.value)}>
          </input><br></br>

          <button>Save</button>
        
        </div>
                  </form>
      }
       <ApplicationCard 
            application = {applications}
       />
      <button>Search Applications</button><br></br>
      <button>Delete Application</button>

    </div>
  );
}

export default App;