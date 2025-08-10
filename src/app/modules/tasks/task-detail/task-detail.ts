import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../../cores/services/task-service/task-service';
import { TaskDTO } from '../../../cores/models/task-dto';
import { HttpErrorResponse } from '@angular/common/http';
import { MessageService } from 'primeng/api';
import { Store } from '@ngrx/store';
import { taskActions } from '../../../cores/store/task/task-action';
import { selectTaskById } from '../../../cores/store/task/task-selector';
import { map, take } from 'rxjs';

@Component({
  selector: 'app-task-detail',
  standalone: false,
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css',
})
export class TaskDetail implements OnInit {
  public title: string;
  private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  private store: Store = inject(Store);
  private targetTaskId: string;
  private messageService: MessageService = inject(MessageService);
  public targetTask: TaskDTO;

  constructor() {
    this.title = 'Angular App with PrimeNG';
    this.targetTask = {
      id: '',
      title: '',
      description: '',
      createdDate: new Date('00-00-0000'),
    };

    this.targetTaskId = '';
  }
  ngOnInit(): void {
    this.targetTaskId =
      this.activatedRoute.snapshot.queryParamMap.get('taskId') || '';
    this.getTaskDetails();
  }

  private getTaskDetails(): void {
    this.store
    .select(selectTaskById(this.targetTaskId))
    .pipe(take(1))
    .subscribe((task: TaskDTO | undefined) => {
      if (task) {
        this.targetTask = task;
      } else {
        this.messageService.add({
          severity: 'error',
          summary: 'Task',
          detail: 'Unable to get task details.',
        });
      }
    });
  }

  public goToList(): void {
    this.router.navigateByUrl('/task/tasklist');
  }
}
