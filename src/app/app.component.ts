import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskFormComponent } from './task-form/task-form.component';
import { TaskListComponent } from './task-list/task-list.component';
import { Task } from './task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TaskFormComponent, TaskListComponent],
  template: `
    <div class="container">

      <button class="add-btn" (click)="openAdd()">+ Add Task</button>

      <app-task-list
        *ngIf="!showForm"
        [tasks]="tasks"
        (edit)="openEdit($event)"
        (delete)="confirmDelete($event)">
      </app-task-list>

      <app-task-form
        *ngIf="showForm"
        [task]="currentTask"
        [editMode]="editIndex !== null"
        (saveTask)="saveTask($event)"
        (cancel)="closeForm()">
      </app-task-form>

    </div>
  `
})
export class AppComponent {
  tasks: Task[] = [];

  showForm = false;
  editIndex: number | null = null;

  currentTask: Task = this.emptyTask();

  emptyTask(): Task {
    return {
      assignedTo: '',
      status: 'Pending',
      dueDate: '',
      priority: 'Low',
      comment: ''
    };
  }

  openAdd() {
    this.currentTask = this.emptyTask();
    this.editIndex = null;
    this.showForm = true;
  }

  openEdit(index: number) {
    this.currentTask = { ...this.tasks[index] };
    this.editIndex = index;
    this.showForm = true;
  }

  saveTask(task: Task) {
    if (this.editIndex === null) {
      this.tasks.push(task);
    } else {
      this.tasks[this.editIndex] = task;
    }
    this.closeForm();
  }

  closeForm() {
    this.showForm = false;
  }

  confirmDelete(index: number) {
    if (confirm('Do you want to delete this task?')) {
      this.tasks.splice(index, 1);
    }
  }
}
