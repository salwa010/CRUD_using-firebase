import {
  Component,
  EventEmitter,
  Output,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Task } from '../../models/task';

@Component({
  selector: 'app-create-task',
  imports: [ReactiveFormsModule],
  templateUrl: './create-task.component.html',
  styleUrl: './create-task.component.css',
})
export class CreateTaskComponent {
  @Output() closeForm = new EventEmitter<boolean>();
  @Output() taskFormData = new EventEmitter<Task>();
  @Input() editBtn: boolean = false;
  taskForm!: FormGroup;
  @Input() editTaskData!: Task | null;
  ngOnInit() {
    this.taskForm = new FormGroup({
      title: new FormControl(''),
      description: new FormControl(''),
      assignedTo: new FormControl(''),
      createdAt: new FormControl(''),
      priority: new FormControl('low'),
      status: new FormControl('open'),
    });
    if (this.editBtn && this.editTaskData) {
      this.taskForm.patchValue({
        title: this.editTaskData.title,
        description: this.editTaskData.description,
        assignedTo: this.editTaskData.assignedTo,
        createdAt: this.editTaskData.createdAt,
        priority: this.editTaskData.priority,
        status: this.editTaskData.status,
      });
    }
  }
  ngOnChanges() {
    // 👇 covers edit switching without destroying component
    if (this.taskForm && this.editTaskData) {
      this.taskForm.patchValue(this.editTaskData);
      console.log("this works")
    }
  }
  onCloseForm() {
    this.closeForm.emit(false);
  }
  addTask() {
    this.taskFormData.emit(this.taskForm.value);
    this.closeForm.emit(false);
    console.log(this.taskForm.value);
  }
}
