function Sidebar({ currentPage = "Dashboard", onNavigate }){
    const pages = ["Dashboard", "Patients", "Doctors", "Appointments", "Departments", "Settings"];
    return (
        <aside className="sidebar">

            <div className="logo">
                <h2> MediCare </h2>
                <p>Hospital Management</p>
            </div>

            <ul className="sidebar-menu">
                {pages.map((page) => (
                    <li key={page}>
                        <button
                            className={currentPage === page ? "active" : ""}
                            onClick={() => onNavigate?.(page)}
                        >{page}</button>
                    </li>
                ))}
            </ul>

            <div className="sidebar-footer">
                <p>Hospital Administration</p>
            </div>

        </aside>
    );
}

export default Sidebar;
