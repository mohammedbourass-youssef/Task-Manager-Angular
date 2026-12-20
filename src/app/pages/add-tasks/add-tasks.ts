import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task-service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-tasks',
  imports: [RouterLink , ReactiveFormsModule],
  templateUrl: './add-tasks.html',
  styleUrl: './add-tasks.css',
})
export class AddTasks {
  fb = inject(FormBuilder);
  private readonly taskservice = inject(TaskService);
  private readonly toastr = inject(ToastrService);
  private readonly router = inject(Router);
 taskForm = this.fb.group({
    title: ['', [Validators.required]],
    desc: ['', [Validators.required]],
  });

  Submit(){
    if(this.taskForm.valid) {
      this.taskservice.addNewTask(this.taskForm.controls.title.value ?? '', this.taskForm.controls.desc.value ?? '');
      this.toastr.success('Task added successfully!', 'Success');
      this.router.navigate(["/"]);
    }
  }
}
