import { TaskService } from './../service/task.service';
import { Component, OnInit } from '@angular/core';
import { CreateTaskComponent } from './create-task/create-task.component';
import { CommonModule } from '@angular/common';
import { Task } from '../models/task';

@Component({
  selector: 'app-dashboard',
  imports: [CreateTaskComponent, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  showForm: boolean = false;
  taskArray: Array<any> = [];
  editingId: string | null = null;
  editingTask: any = null;
  editMode: boolean = false;
  isLoading: boolean = false;
  constructor(private TaskService: TaskService) {}
  ngOnInit(): void {
    this.fetchData();
  }

  createTask(data: Task) {
    // console.log(data);
    this.TaskService.addTask(data).subscribe((res) => {
      // console.log('Task added successfully', res);
      this.fetchData();
      this.editMode = false;
    });
  }
  fetchData() {
    // this.TaskService.getTasks().subscribe(
    //   (res) => {
    //     this.taskArray = Object.keys(res).map(key => ({ id: key, ...res[key] }));
    //     console.log(this.taskArray);
    //   }
    // )
    this.isLoading = true;
    this.TaskService.getTasks().subscribe((res) => {
      // console.log(res);
      if (!res) {
        this.taskArray = [];
        console.log('No tasks found');
        return;
      }
      this.taskArray = Object.keys(res).map((key) => ({
        id: key,
        ...res[key],
      }));
      this.isLoading = false;
      console.log(this.taskArray);
    });
  }

  deleteTask(id: string) {
    this.TaskService.deleteTask(id).subscribe((res) => {
      // console.log(res);
      this.ngOnInit();
    });
  }

  openCreateModal() {
    this.showForm = true;
  }
  closeCreateForm() {
    this.showForm = false;
    this.editMode = false;
    this.editingId = null;
    this.editingTask = null;
  }
  editTask(id: string) {
    this.editingTask = this.taskArray.find((task) => task.id === id);
    this.editMode = true;
    this.showForm = true; // 👈 MUST be last
  }
  handleFormSubmit(data: Task) {
    if (this.editMode && this.editingTask?.id) {
      this.TaskService.updateTask(this.editingTask.id, data).subscribe(() => {
        this.fetchData();
        this.closeCreateForm();
      });
    } else {
      this.TaskService.addTask(data).subscribe(() => {
        this.fetchData();
        this.closeCreateForm();
      });
    }
  }
}
