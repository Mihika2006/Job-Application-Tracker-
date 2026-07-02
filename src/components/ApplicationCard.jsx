function ApplicationCard(props){
    return (
        <div>
            
            <h3><b>Comapny : </b>{props.app.company}</h3>
            <p><b>Role : </b>{props.app.role}</p>

            <button 
                    onClick = {() => 
                        props.deleteApplication(props.index)}
            >
            Delete
            </button>
            <button
                    onClick={() =>
                        props.editApplication(props.index)}
            >
            Edit
            </button>
        </div>

        
    );
}
export default ApplicationCard;