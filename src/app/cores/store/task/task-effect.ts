import { inject, Injectable } from '@angular/core';
import { TaskService } from '../../services/task-service/task-service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { taskActions } from './task-action';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { TaskDTO } from '../../models/task-dto';

@Injectable()
export class TaskEffects {
  private taskService: TaskService = inject(TaskService);
  private actions: Actions = inject(Actions);

  public loadTasks = createEffect(() => {
    return this.actions.pipe(
      ofType(taskActions.load),
      exhaustMap(() => {
        return this.taskService.getTasks().pipe(
          map((tasks: TaskDTO[]) => {
            return taskActions.loadSuccess({ payload: tasks });
          }),
          catchError(() => {
            return of(taskActions.loadFail);
          })
        );
      })
    );
  });

  public deleteTask = createEffect(() => {
    return this.actions.pipe(
      ofType(taskActions.deleteTask),
      exhaustMap(({ id }) => {
        return this.taskService.deleteTask(id).pipe(
          map(() => {
            return taskActions.deleteTaskSuccess({ id: id });
          }),
          catchError(() => {
            return of(taskActions.deleteTaskFail());
          })
        );
      })
    );
  });

  public addTask = createEffect(() => {
    return this.actions.pipe(
      ofType(taskActions.addTask),
      exhaustMap(({ payload }) => {
        return this.taskService.createTask(payload).pipe(
          map(() => {
            return taskActions.addTaskSuccess({ payload: payload });
          }),
          catchError(() => {
            return of(taskActions.addTaskFail());
          })
        );
      })
    );
  });

  public updateTask = createEffect(() => {
    return this.actions.pipe(
      ofType(taskActions.updateTask),
      exhaustMap(({ payload: { id, task } }) => {
        return this.taskService.updateTask(task).pipe(
          map(() => {
            return taskActions.updateTaskSuccess({ payload: { id, task } });
          }),
          catchError(() => {
            return of(taskActions.updateTaskFailed());
          })
        );
      })
    );
  });
}
