import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Task } from '../../models/task.model';
import { TaskService } from '../../services/task-service';

@Component({
  selector: 'app-task-details',
  imports: [RouterLink],
  templateUrl: './task-details.html',
  styleUrl: './task-details.css',
})
export class TaskDetails {
  private readonly route = inject(ActivatedRoute);
  private readonly taskService = inject(TaskService);
  taskId = signal<number | null>(null);

  task = computed<Task | undefined>(() => {
     if(!this.taskId()) return undefined;
     return  this.taskService.getTaskById(Number(this.taskId())) ;  
  });

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.taskId.set(id);
  }
}