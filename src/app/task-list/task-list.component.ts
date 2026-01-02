import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <input
      class="search"
      placeholder="Search task..."
      (input)="search($event)"
    />

    <table>
      <thead>
        <tr>
          <th>Assigned To</th>
          <th>Status</th>
          <th>Due Date</th>
          <th>Priority</th>
          <th>Comment</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr *ngFor="let task of filteredTasks; let i = index">
          <td>{{ task.assignedTo }}</td>
          <td>{{ task.status }}</td>
          <td>{{ task.dueDate }}</td>
          <td>{{ task.priority }}</td>
          <td>{{ task.comment }}</td>
          <td>
            <button (click)="edit.emit(i)">Edit</button>
            <button class="delete" (click)="delete.emit(i)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  `
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Output() edit = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();

  filteredTasks: Task[] = [];

  ngOnInit() {
    this.filteredTasks = this.tasks;
  }

  ngOnChanges() {
    this.filteredTasks = this.tasks;
  }

  search(event: any) {
    const value = event.target.value.toLowerCase();
    this.filteredTasks = this.tasks.filter(t =>
      t.assignedTo.toLowerCase().includes(value)
    );
  }
}
