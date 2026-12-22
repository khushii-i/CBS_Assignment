import type { Assignment } from "../types";

interface AssignmentItemProps {
  assignment: Assignment;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function AssignmentItem({ assignment, onToggle, onDelete }: AssignmentItemProps) {
  const { id, title, subject, priority, completed } = assignment;

  return (
    <li className={completed ? "item done" : "item"}>
      <input type="checkbox" aria-label={`Mark ${title}`} checked={completed} onChange={() => onToggle(id)} />
      <div className="info">
        <strong>{title}</strong>
        <span>{subject}</span>
      </div>
      <span className={`badge ${priority.toLowerCase()}`}>{priority}</span>
      <button type="button" onClick={() => onDelete(id)}>Delete</button>
    </li>
  );
}
