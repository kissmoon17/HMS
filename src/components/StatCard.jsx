function StatCard({ title, value, description }) {
    // ({ title, value, description }) These are called props.
    //Props allow us to pass information from one component to another.

    return (

        <div className="stat-card">

            <h3>{title}</h3>

            <h1>{value}</h1>

            <p>{description}</p>

        </div>

    );
}

export default StatCard;