import { useState, type ChangeEvent, type FormEvent } from "react";
import type { NewAssignment, Priority } from "../types";

interface AssignmentFormProps {
  onAdd: (assignment: NewAssignment) => void;
}

const emptyForm: NewAssignment = { title: "", subject: "", priority: "Medium" };

export default function AssignmentForm({ onAdd }: AssignmentFormProps) {
  const [form, setForm] = useState<NewAssignment>(emptyForm);

  const handleText = (e: ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePriority = (e: ChangeEvent<HTMLSelectElement>): void => {
    setForm((prev) => ({ ...prev, priority: e.target.value as Priority }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const title = form.title.trim();
    const subject = form.subject.trim();
    if (!title || !subject) return;
    onAdd({ ...form, title, subject });
    setForm(emptyForm);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input name="title" placeholder="Assignment title" value={form.title} onChange={handleText} required />
      <input name="subject" placeholder="Subject" value={form.subject} onChange={handleText} required />
      <select aria-label="Priority" value={form.priority} onChange={handlePriority}>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
}
