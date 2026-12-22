import { useState } from "react";
import AssignmentForm from "./components/AssignmentForm";
import AssignmentItem from "./components/AssignmentItem";
import FilterBar from "./components/FilterBar";
import type { Assignment, Filter, NewAssignment } from "./types";

const initialAssignments: Assignment[] = [
  { id: 1, title: "Figma prototype", subject: "FEWD", priority: "High", completed: false },
  { id: 2, title: "CSS showcase", subject: "FEWD", priority: "Medium", completed: true },
];

export default function App() {
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [filter, setFilter] = useState<Filter>("All");

  const addAssignment = (data: NewAssignment): void => {
    setAssignments((prev) => [...prev, { ...data, id: Date.now(), completed: false }]);
  };

  const toggleAssignment = (id: number): void => {
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, completed: !a.completed } : a)));
  };

  const deleteAssignment = (id: number): void => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  };

  const visible = assignments.filter((a) => filter === "All" || a.completed === (filter === "Completed"));
  const pending = assignments.filter((a) => !a.completed).length;

  return (
    <main className="app">
      <h1>Assignment Tracker</h1>
      <p>{pending} pending of {assignments.length}</p>
      <AssignmentForm onAdd={addAssignment} />
      <FilterBar current={filter} onChange={setFilter} />
      {visible.length === 0 ? (
        <p>No assignments here.</p>
      ) : (
        <ul>
          {visible.map((a) => (
            <AssignmentItem key={a.id} assignment={a} onToggle={toggleAssignment} onDelete={deleteAssignment} />
          ))}
        </ul>
      )}
    </main>
  );
}
