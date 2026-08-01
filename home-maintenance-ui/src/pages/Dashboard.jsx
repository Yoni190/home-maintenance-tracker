import { useEffect, useState } from "react";
import dashboardService from "../api/dashboardService";
import "./Dashboard.css";
import PageTitle from "../components/PageTitle";

const Dashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const data = await dashboardService.getDashboard();
            setDashboard(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading)
        return <h2>Loading...</h2>;

    return (
        <>
            <PageTitle title="Home" />
            <div className="dashboard">

                <h1>Dashboard</h1>

                <div className="summary-cards">

                    <div className="card">
                        <h3>Total Items</h3>
                        <span>{dashboard.summary.totalItems}</span>
                    </div>

                    <div className="card overdue">
                        <h3>Overdue</h3>
                        <span>{dashboard.summary.overdueItems}</span>
                    </div>

                    <div className="card today">
                        <h3>Due Today</h3>
                        <span>{dashboard.summary.dueToday}</span>
                    </div>

                    <div className="card week">
                        <h3>Due This Week</h3>
                        <span>{dashboard.summary.dueThisWeek}</span>
                    </div>

                </div>

                <div className="dashboard-sections">

                    <section className="panel">

                        <h2>Upcoming Maintenance</h2>

                        {
                            dashboard.upcoming.length === 0
                                ? <p>No upcoming maintenance.</p>
                                : dashboard.upcoming.map(item => (
                                    <div className="maintenance-item" key={item.id}>

                                        <div>
                                            <h3>{item.title}</h3>

                                            <small>
                                                Due on {new Date(item.nextDue).toLocaleDateString()}
                                            </small>
                                        </div>

                                        <span className="badge">
                                            {item.daysRemaining} days
                                        </span>

                                    </div>
                                ))
                        }

                    </section>

                    <section className="panel">

                        <h2>Overdue</h2>

                        {
                            dashboard.overdue.length === 0
                                ? <p>🎉 Nothing is overdue.</p>
                                : dashboard.overdue.map(item => (
                                    <div className="maintenance-item" key={item.id}>
                                        <h3>{item.title}</h3>
                                    </div>
                                ))
                        }

                    </section>

                </div>

            </div>
        </>
    );
};

export default Dashboard;