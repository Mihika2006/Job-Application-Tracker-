import ApplicationCard from "../components/ApplicationCard";
import { Link } from "react-router-dom";


function Dashboard(props) {

    const totalCount = props.applications.length;

    const appliedCount = props.applications.filter(
        app => app.status === "Applied"
    ).length;

    const interviewCount = props.applications.filter(
        app => app.status === "Interview"
    ).length;

    const rejectedCount = props.applications.filter(
        app => app.status === "Rejected"
    ).length;

    const selectedCount = props.applications.filter(
        app => app.status === "Selected"
    ).length;

    return (

        
        <div className="dashboard-container">

            <div className="dashboard-header">

                <h1>Job Application Tracker</h1>

                <p>Track all your internship and job applications in one place.</p>

                <Link to="/add" className="add-application-btn">
                    <button>Add New Application</button>
                </Link>

            </div>

            <div className="stats-header">

                <div className="stat-box">
                    <h3>Total</h3>
                    <p>{totalCount}</p>
                </div>

                <div className="stat-box">
                    <h3>Applied</h3>
                    <p>{appliedCount}</p>
                </div>

                <div className="stat-box">
                    <h3>Interview</h3>
                    <p>{interviewCount}</p>
                </div>

                <div className="stat-box">
                    <h3>Selected</h3>
                    <p>{selectedCount}</p>
                </div>

                <div className="stat-box">
                    <h3>Rejected</h3>
                    <p>{rejectedCount}</p>
                </div>

            </div>

            <div className="search-filter">

                <input
                    type="text"
                    placeholder="Search company..."
                    value={props.search}
                    onChange={(e) => props.setSearch(e.target.value)}
                />

                <select
                    value={props.filter}
                    onChange={(e) => props.setFilter(e.target.value)}
                >
                    <option>All</option>
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Selected</option>
                    <option>Rejected</option>
                </select>

            </div>

            <div className="applications-list">

                {
                    props.applications

                        .filter(application =>

                            (props.filter === "All" ||
                                application.status === props.filter)

                            &&

                            application.company
                                .toLowerCase()
                                .includes(props.search.toLowerCase())

                        )

                        .map((application, index) => (

                            <ApplicationCard

                                key={index}

                                app={application}

                                index={index}

                                deleteApplication={props.deleteApplication}

                                editApplication={props.editApplication}

                            />

                        ))
                }

            </div>

        </div>

    );

}

export default Dashboard;