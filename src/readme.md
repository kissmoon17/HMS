8. How everything connects
This is probably the most important diagram from today's lesson.

Understand this flow:

                index.html
                    |
                    |
                 main.jsx
                    |
                    |
                  App.jsx
                    |
                    |
               Dashboard.jsx
                    |
          +---------+---------+
          |         |         |
          v         v         v
       Sidebar   Navbar   StatCard
                              |
                              |
                        dashboardStats
                              |
                              |
                         PatientTable
                              |
                              |
                           patients
                              |
                              |
                       dashboardData.js

The CSS is imported through main.jsx and applied to the relevant elements.

The important thing is that every file has a responsibility, and the files communicate through imports, exports and props.


Q3. Why store patient information in dashboardData.js instead of PatientTable.jsx?

This is about separation of concerns.

Imagine putting all patient information directly inside PatientTable.jsx:
const patients = [
  { id: 1, name: "John", age: 25 },
  { id: 2, name: "Sarah", age: 30 }
];

It works, but now your component has two responsibilities:
1. Storing patient information.
2. Displaying patient information.
Instead, we separate them.

dashboardData.js stores the information:
export const patients = [
  { id: 1, name: "John", age: 25 },
  { id: 2, name: "Sarah", age: 30 }
];

PatientTable.jsx displays it.

Why is this better?

Later, when we connect our hospital system to a backend API, we can replace the sample data with real patient data without rewriting the entire table component.

That's an important software development principle: each file should have a clear responsibility.

✅ Correct answer: Dashboard is the parent, and DoctorCard is the child.

Why?

Look at this code:
function Dashboard() {
    return (
        <div>
            <DoctorCard
                name="Dr. John"
                specialization="Cardiologist"
                experience={8}
            />
        </div>
    );
}

Dashboard renders DoctorCard inside its JSX.

Think of it this way:
- Dashboard = Parent
- DoctorCard = Child
The parent passes information (props) to the child.