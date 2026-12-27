import StudentManagement from "./components/StudentManagement/StudentManagement";
import "./App.css";

export default function App() {
  return (
    <>
      <header className="app-header">
        <h1>Student Management</h1>
        <p>Add students, update marks, delete, and view averages</p>
      </header>
      <main className="page">
        <StudentManagement />
      </main>
    </>
  );
}
