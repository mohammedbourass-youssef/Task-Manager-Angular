import { Injectable, signal } from '@angular/core';
import { FilterType, Task } from '../models/task.model'; // adjust path if needed

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private taskSignal= signal<Task[]>([
    {
      id: 1,
      title: 'Setup Angular layout',
      description: 'Create the header, main router-outlet, and footer components.',
      completed: true,
      createdAt: new Date('2026-12-18'),
    },
    {
      id: 2,
      title: 'Style task cards with Tailwind',
      description: 'Design a clean card component for TaskListItem with status badges.',
      completed: true,
      createdAt: new Date('2026-12-19'),
    },
    {
      id: 3,
      title: 'Build Add Task page',
      description: 'Create a form to add new tasks into TaskService.',
      completed: false,
      createdAt: new Date('2026-12-20'),
    },
    {
      id: 4,
      title: 'Add task filters',
      description: 'Filter tasks by All, Pending, and Done using computed().',
      completed: false,
      createdAt: new Date('2026-12-20'),
    },
    {
      id: 5,
      title: 'Connect Task Details route',
      description: 'Show full task info when clicking a task item.',
      completed: false,
      createdAt: new Date('2026-12-20'),
    },
  ]);


 // public tasks = this.taskSignal.asReadonly();

  getTaskById(id:Number) {
    return this.taskSignal().find(x=>x.id===id);
  }

  addNewTask(title: string, desc: string) {
    const task: Task = {
      id: this.taskSignal().length ? Math.max(...this.taskSignal().map((t) => t.id)) + 1 : 1,
      title,
      description: desc,
      completed: false,
      createdAt: new Date(),
    };

    this.taskSignal.update((list) => [...list, task]);
  }
  getFiltredData(filter : FilterType){
    switch(filter) {
      case FilterType.completed : return this.taskSignal().filter(x=>x.completed);
      case FilterType.inprogress : return this.taskSignal().filter(x=>!x.completed);
      default : return this.taskSignal();
    }
  } 
  deleteTask(id : Number){
    this.taskSignal.update((list) => list.filter((t) => t.id !== id));
  }
  toggleTaskStatus(id: number) {
  this.taskSignal.update((list) =>
    list.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
  );
}
}