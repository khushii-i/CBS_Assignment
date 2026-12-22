export type Priority = "Low" | "Medium" | "High";

export type Filter = "All" | "Pending" | "Completed";

export interface Assignment {
  id: number;
  title: string;
  subject: string;
  priority: Priority;
  completed: boolean;
}

export type NewAssignment = Pick<Assignment, "title" | "subject" | "priority">;
