import {useState} from "react";

function App(){
  // current value = showForm
  // function to update the value = setShowForm
  const [showForm , setShowForm] = useState(false); //we don't ant the form to be displayed initially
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

          <input placeholder = "Company name" type = "text"></input><br></br>
          <input placeholder = "Position" type = "text"></input><br></br>
          <input placeholder = "Application Date" type = "date"></input><br></br>
          <button>Save</button>
        
        </div>
                  </form>
      }
      <button>Search Applications</button><br></br>
      <button>Delete Application</button>
    </div>
  );
}

export default App;