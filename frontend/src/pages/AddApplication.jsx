import { Link } from "react-router-dom";

function AddApplication(props) {

    return (

        <div className="add-application-container">

            <h1>Add New Application</h1>

            <form
                className="form-container"
                onSubmit={props.addApplication}
            >

                <input

                    type="text"

                    placeholder="Company Name"

                    value={props.company}

                    onChange={(e) =>
                        props.setCompany(e.target.value)
                    }

                />

                <input

                    type="text"

                    placeholder="Role"

                    value={props.role}

                    onChange={(e) =>
                        props.setRole(e.target.value)
                    }

                />

                <input

                    type="date"

                    value={props.dateApplied}

                    onChange={(e) =>
                        props.setDateApplied(e.target.value)
                    }

                />

                <input

                    type="url"

                    placeholder="Job Link"

                    value={props.jobLink}

                    onChange={(e) =>
                        props.setJobLink(e.target.value)
                    }

                />

                <select

                    value={props.status}

                    onChange={(e) =>
                        props.setStatus(e.target.value)
                    }

                >

                    <option value="Applied">
                        Applied
                    </option>

                    <option value="Interview">
                        Interview
                    </option>

                    <option value="Selected">
                        Selected
                    </option>

                    <option value="Rejected">
                        Rejected
                    </option>

                </select>

                <button type="submit">

                    Save Application
 
                </button>

                <Link to="/">
                    <button>← Back to Dashboard</button>
                </Link>

            </form>

        </div>

    );

}

export default AddApplication;