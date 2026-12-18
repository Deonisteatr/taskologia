import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../task';

@Component({
  imports: [],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  @Input({ required: true }) task!: Task;
  @Output('toggle') toggled: EventEmitter<Task> = new EventEmitter<Task>();
  @Output('delete') deleted: EventEmitter<number> = new EventEmitter<number>();

  toggle(): void {
    this.toggled.emit(this.task);
  }
  delete(): void {
    this.deleted.emit(this.task.id);
  }
}
