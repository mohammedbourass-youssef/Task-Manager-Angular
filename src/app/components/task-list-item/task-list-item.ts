import { Component, inject, input } from '@angular/core';
import { Task } from '../../models/task.model';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { async } from 'rxjs';
import Swal from 'sweetalert2';
import { TaskService } from '../../services/task-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-task-list-item',
  imports: [DatePipe, RouterLink],
  templateUrl: './task-list-item.html',
  styleUrl: './task-list-item.css',
})
export class TaskListItem {
  task = input.required<Task>();
  private readonly taskservice = inject(TaskService);
    private readonly toastr = inject(ToastrService);

    toggleTaskStatus(){
      this.taskservice.toggleTaskStatus(this.task().id);
    }
 async deleteTask()  {
    const result = await Swal.fire({
      title: 'Delete task?',
      text: `"${this.task().title}" will be permanently removed.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#6b7280',
      confirmButtonText: 'Yes, delete it',
    });

    if (result.isConfirmed) {
      this.taskservice.deleteTask(this.task().id);
      this.toastr.success("the Task Deleted succesfully" );
    }
  }
}
