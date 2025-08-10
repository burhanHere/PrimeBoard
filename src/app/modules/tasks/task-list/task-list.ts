import { Component, inject, OnInit } from '@angular/core';
import { TaskService } from '../../../cores/services/task-service/task-service';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';
import { CreateUpdateTaskFormStructure } from '../../../cores/constants/create-update-task-form-structure';
import { TaskDTO } from '../../../cores/models/task-dto';
import { Router } from '@angular/router';
import { CreateUpdateInputStructure } from '../../../cores/models/create-update-input-structure';
import { catchError, map, Observable, take } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectTasks } from '../../../cores/store/task/task-selector';
import { taskActions } from '../../../cores/store/task/task-action';
import { Actions, ofType } from '@ngrx/effects';
import { selectPermissions } from '../../../cores/store/premission/permission-selector';
import { Permission } from '../../../cores/models/permission';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList implements OnInit {
  private store: Store = inject(Store);
  private messageService: MessageService = inject(MessageService);
  private router: Router = inject(Router);
  private actions: Actions = inject(Actions);
  public title: string;
  public tasks: Observable<TaskDTO[]> | undefined;
  public createUpdateVisibility: boolean;
  public deleteConfirmationVisibility: boolean;
  public createUpdateDataInput: CreateUpdateInputStructure;
  public selectedTask: TaskDTO;

  constructor() {
    this.store.dispatch(taskActions.load()); // to activate the actionto load data form json-server
    this.title = 'Welcome to the Angular App with PrimeNG';
    this.createUpdateVisibility = false;
    this.deleteConfirmationVisibility = false;
    this.tasks = undefined;
    this.createUpdateDataInput = {
      formStructure: CreateUpdateTaskFormStructure,
      update: false,
      formData: [],
    };
    this.selectedTask = {
      id: '',
      title: '',
      description: '',
      createdDate: new Date('00-00-0000'),
    };
  }

  ngOnInit(): void {
    this.getTasks();
  }

  public getTasks(): void {
    this.tasks = this.store.select(selectTasks).pipe(
      map((tasks: TaskDTO[]) => {
        if (tasks.length === 0) {
          this.messageService.add({
            severity: 'info',
            summary: 'Task',
            detail: 'No Task listed yet.',
          });
          return [];
        }

        return [...tasks].sort((a, b) => {
          return (
            new Date(b.createdDate).getTime() -
            new Date(a.createdDate).getTime()
          );
        });
      })
    );
  }

  public showDelete(task: any): void {
    this.deleteConfirmationVisibility = true;
    this.selectedTask = task;
  }

  public showCreateUpdateForCreate(): void {
    this.createUpdateVisibility = true;
    this.createUpdateDataInput.formData = [];
    this.createUpdateDataInput.update = false;
    this.createUpdateDataInput.formStructure = CreateUpdateTaskFormStructure;
  }

  public showCreateUpdateForUpdate(task: any): void {
    this.createUpdateVisibility = true;
    this.selectedTask = task;
    this.createUpdateDataInput.formData = [
      { formControlName: 'title', value: this.selectedTask.title },
      { formControlName: 'description', value: this.selectedTask.description },
    ];
    this.createUpdateDataInput.update = true;
    this.createUpdateDataInput.formStructure = CreateUpdateTaskFormStructure;
  }

  public refresh(): void {
    this.getTasks();
  }

  public ondeleteConfirmationDialogClose($event: boolean): void {
    if ($event) {
      this.actions
        .pipe(
          ofType(taskActions.deleteTaskSuccess, taskActions.deleteTaskFail),
          take(1)
        )
        .subscribe((response) => {
          if (response.type === taskActions.deleteTaskSuccess.type) {
            this.messageService.add({
              severity: 'success',
              summary: 'Success',
              detail: 'Task deleted successfully',
            });
          } else {
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'Failed to delete task',
            });
          }
        });
      this.store.dispatch(taskActions.deleteTask({ id: this.selectedTask.id }));
    }
    this.selectedTask = {
      id: '',
      title: '',
      description: '',
      createdDate: new Date('00-00-0000'),
    };
    this.deleteConfirmationVisibility = false;
  }

  public onFormSubmited($event: { submitForm: boolean; task: TaskDTO | null }) {
    if ($event.submitForm) {
      if (this.createUpdateDataInput.update) {
        this.updateTask($event);
      } else {
        this.createTask($event);
      }
    } else {
      this.selectedTask = {
        id: '',
        title: '',
        description: '',
        createdDate: new Date('00-00-0000'),
      };
    }
  }

  private createTask($event: {
    submitForm: boolean;
    task: TaskDTO | null;
  }): void {
    const newTask: Partial<TaskDTO> = {
      title: $event.task?.title || '',
      description: $event.task?.description || '',
      createdDate: new Date(),
    };
    this.actions
      .pipe(
        ofType(taskActions.addTaskSuccess, taskActions.addTaskFail),
        take(1)
      )
      .subscribe((response) => {
        if (response.type === taskActions.addTaskSuccess.type) {
          this.store.dispatch(taskActions.load());
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Task Added Successfully.',
          });
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to add task.',
          });
        }
      });
    this.store.dispatch(taskActions.addTask({ payload: newTask as TaskDTO }));
  }

  private updateTask($event: {
    submitForm: boolean;
    task: TaskDTO | null;
  }): void {
    const updateTask: TaskDTO = {
      id: this.selectedTask.id,
      title: $event.task?.title || '',
      description: $event.task?.description || '',
      createdDate: this.selectedTask.createdDate,
    };

    this.actions
      .pipe(
        ofType(taskActions.updateTaskSuccess, taskActions.updateTaskFailed),
        take(1)
      )
      .subscribe((response) => {
        if (response.type === taskActions.updateTaskSuccess.type) {
          this.messageService.add({
            severity: 'success',
            summary: 'Success',
            detail: 'Task Updated Successfully.',
          });
        } else {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Failed to update task.',
          });
        }
      });

    this.store.dispatch(
      taskActions.updateTask({
        payload: { id: this.selectedTask.id, task: updateTask },
      })
    );
  }
  public goToDetails(task: TaskDTO): void {
    this.router.navigateByUrl(`/task/taskdetail?taskId=${task.id}`);
  }
}
