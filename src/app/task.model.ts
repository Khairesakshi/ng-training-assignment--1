export interface Task {
  assignedTo: string;
  status: 'Completed' | 'Pending';
  dueDate: string;
  priority: 'High' | 'Low';
  comment: string;
}
