import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="form-panel">
      <h3>{{ editMode ? 'Edit Task' : 'Add Task' }}</h3>

      <label>Assigned To</label>
      <input [(ngModel)]="task.assignedTo" />

      <label>Status</label>
      <select [(ngModel)]="task.status">
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>

      <label>Due Date</label>
      <input type="date" [(ngModel)]="task.dueDate" />

      <label>Priority</label>
      <select [(ngModel)]="task.priority">
        <option value="High">High</option>
        <option value="Low">Low</option>
      </select>

      <label>Comment</label>
      <textarea [(ngModel)]="task.comment"></textarea>

      <div class="form-buttons">
        <button (click)="save()">Save</button>
        <button class="cancel" (click)="cancel.emit()">Cancel</button>
      </div>
    </div>
  `
})
export class TaskFormComponent {
  @Input() task!: Task;
  @Input() editMode = false;

  @Output() saveTask = new EventEmitter<Task>();
  @Output() cancel = new EventEmitter<void>();

  save() {
    this.saveTask.emit(this.task);
  }
}
