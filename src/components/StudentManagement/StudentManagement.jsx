import { useState } from "react";

const Students = [
  { id: 1, name: "Suraj", course: "MERN Stack", marks: 82 },
  { id: 2, name: "Nyra", course: "React", marks: 75 },
  { id: 3, name: "Rahul", course: "JavaScript", marks: 55 }
];

export default function StudentManagement() {
  const [students, setStudents] = useState(Students);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [marks, setMarks] = useState("");
  // Add Student
  function addStudent(e) {
    e.preventDefault();
    if (name === "" || course === "" || marks === "") {
      alert("Please fill all fields");
      return;
    }
    const newStudent = {
      id: Date.now(),
      name: name,
      course: course,
      marks: Number(marks)
    };
    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
    setMarks("");
  }
  // Update Marks
  function updateMarks(id, newMarks) {
    const updatedStudents = students.map((student) => {
      if (student.id === id) {
        return {
          ...student,
          marks: Number(newMarks)
        };
      }
      return student;
    });
    setStudents(updatedStudents);
  }
  // Delete Student
  function deleteStudent(id) {
    const updatedStudents = students.filter((student) => {
      return student.id !== id;
    });
    setStudents(updatedStudents);
  }
  // Calculate Average
  let totalMarks = 0;
  students.forEach((student) => {
    totalMarks = totalMarks + student.marks;
  });
  let average = students.length > 0
    ? (totalMarks / students.length).toFixed(2)
    : 0;

  return (
    <section>
      <h2>Student Management</h2>
      <form onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <input
          type="number"
          placeholder="Marks"
          min="0"
          max="100"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>
      <h3>Total Students: {students.length}</h3>
      <h3>Average Marks: {average}</h3>
      <h3>All Students</h3>
      {students.map((student) => (
        <div className="card" key={student.id}>
          <p>Name: {student.name}</p>
          <p>Course: {student.course}</p>
          <p>Marks: {student.marks}</p>
          <input
            type="number"
            min="0"
            max="100"
            value={student.marks}
            onChange={(e) =>
              updateMarks(student.id, e.target.value)
            }
          />
          <button onClick={() => deleteStudent(student.id)}>
            Delete
          </button>
        </div>
      ))}
      <h3>Students scoring more than 60</h3>
      {students
        .filter((student) => student.marks > 60)
        .map((student) => (
          <p key={student.id}>
            {student.name} - {student.marks}
          </p>
        ))}
    </section>
  );
}
