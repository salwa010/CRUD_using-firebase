import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../models/task';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  taskUrl!: string;
  editTaskData: any = null;

  constructor(private http: HttpClient) {
    this.taskUrl =
      'https://angularhttp-30705-default-rtdb.firebaseio.com/task.json';
  }
  addTask(data: Task): Observable<any> {
    return this.http.post<any>(this.taskUrl, data);
  }

  getTasks(): Observable<any> {
    return this.http.get<any>(this.taskUrl);
  }

  getTaskById(id: string): Observable<any> {
    const url = this.taskUrl.replace('.json', `/${id}.json`);
    return this.http.get<any>(url);
  }

  updateTask(id: string, task: Task): Observable<any> {
    const url = this.taskUrl.replace('.json', `/${id}.json`);
    return this.http.put<any>(url, task);
  }

  deleteTask(id: string): Observable<any> {
    const url = this.taskUrl.replace('.json', `/${id}.json`);
    return this.http.delete<any>(url);
  }
}
