import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { JsonFakeApiUrls } from '../../constants/json-fake-api-urls';
import { Observable } from 'rxjs';
import { TaskDTO } from '../../models/task-dto';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private httpClient: HttpClient = inject(HttpClient);
  private jsonFakeApiUrls: any;
  constructor() {
    this.jsonFakeApiUrls = JsonFakeApiUrls;
  }

  public getTasks(): Observable<TaskDTO[]> {
    return this.httpClient.get<TaskDTO[]>(this.jsonFakeApiUrls.task);
  }

  public getTaskById(taskId: string): Observable<TaskDTO[]> {
    return this.httpClient.get<TaskDTO[]>(
      this.jsonFakeApiUrls.task + '/?id=' + taskId
    );
  }

  public createTask(task: TaskDTO): Observable<any> {
    // not adding id so that the id will be assigned automaticaly which will be a rendom unique string by json-server
    const taskInput = {
      title: task.title,
      description: task.description,
      createdDate: task.createdDate,
    };
    return this.httpClient.post<any>(this.jsonFakeApiUrls.task, taskInput);
  }

  public updateTask(task: TaskDTO): Observable<any> {
    return this.httpClient.put<any>(
      `${this.jsonFakeApiUrls.task}/${task.id}`,
      task
    );
  }

  public deleteTask(taskId: string): Observable<any> {
    return this.httpClient.delete<void>(
      `${this.jsonFakeApiUrls.task}/${taskId}`
    );
  }
}
