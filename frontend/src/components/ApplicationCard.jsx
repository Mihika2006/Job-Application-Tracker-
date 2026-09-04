function ApplicationCard(props) {

    return (

        <div className="application-card">

            <div className="card-header">

                <h2>{props.app.company}</h2>

                <span className={`status ${props.app.status.toLowerCase()}`}>
                    {props.app.status}
                </span>

            </div>

            <p>
                <strong>Role:</strong> {props.app.role}
            </p>

            <p>
                <strong>Applied On:</strong> {props.app.dateApplied}
            </p>

            {
                props.app.jobLink &&

                <p>
                    <strong>Job Link:</strong>{" "}
                    <a
                        href={props.app.jobLink}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Job
                    </a>
                </p>
            }

            <div className="card-buttons">

                <button
                    className="edit-btn"
                    onClick={() => props.editApplication(props.app.id)}
                >
                    Edit
                </button>

                <button
                    className="delete-btn"
                    onClick={() => props.deleteApplication(props.app.id)}
                >
                    Delete
                </button>

            </div>

        </div>

    );

}

export default ApplicationCard;