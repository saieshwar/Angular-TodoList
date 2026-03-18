import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Master } from './Service/master';
import { ApiResponseModel, ITask, Task } from './model/task';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DatePipe, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('angular_17_todo_app_with_api');

  taskList: ITask[] = [];
  taskObj: Task = new Task();

  masterService = inject(Master);

  ngOnInit(): void {
    this.loadAllTask();
  }

  loadAllTask() {
    this.masterService.getAllTaskList().subscribe((res: ApiResponseModel) => {
      this.taskList = res.data;
    });
  }

  addTask() {
    this.masterService.addNewTask(this.taskObj).subscribe(
      (res: ApiResponseModel) => {
        if (res.result) {
          alert('Task created Success');
          this.loadAllTask();
          this.taskObj = new Task();
        }
      },
      (error) => {
        alert('API Call Error');
      },
    );
  }

  updateTask() {
    this.masterService.updateTask(this.taskObj).subscribe(
      (res: ApiResponseModel) => {
        if (res.result) {
          alert('Task updated Success');
          this.loadAllTask();
          this.taskObj = new Task();
        }
      },
      (error) => {
        alert('API Call Error');
      },
    );
  }

  onEdit(item: Task) {
    this.taskObj = item;
  }

  onDelete(itemId: number) {
    const isConfirm = confirm('Are you sure want to delete');
    if (isConfirm) {
      this.masterService.deleteTask(itemId).subscribe(
        (res: ApiResponseModel) => {
          if (res.result) {
            alert('Task Deleted Success');
            this.loadAllTask();
          }
        },
        (error) => {
          alert('API Call Error');
        },
      );
    }
  }

  // @inject(Master) master;
}
