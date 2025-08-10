import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TaskDTO } from '../../models/task-dto';

export const selectTasks = createFeatureSelector<TaskDTO[]>('tasks');

export const selectTaskById = (id: string) =>
  createSelector(selectTasks, (tasks) => {
    return tasks.find((x) => x.id === id);
  });
