function DoctorCard({ name, specialization, experience }) {
    return (
        <div className="doctor-card">
            <h3>{name}</h3>
            <h4>{specialization}</h4>
            <p>{experience} years of experience</p>
        </div>
    );
}

export default DoctorCard;