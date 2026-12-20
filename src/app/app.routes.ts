import { Routes } from '@angular/router';
import { Tasks } from './pages/tasks/tasks';
import { AddTasks } from './pages/add-tasks/add-tasks';
import { TaskDetails } from './pages/task-details/task-details';

export const routes: Routes = [
  {
    path: '',
    component: Tasks,
    title: 'My Tasks',
  },
  {
    path: 'new',
    component: AddTasks,
    title: 'Add Task',
  },
  {
    path: 'task/:id',
    component: TaskDetails,
    title: 'Task Details',
  },
  {
    path: '**',
    redirectTo: '',
  },
];