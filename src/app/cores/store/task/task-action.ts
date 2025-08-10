import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { TaskDTO } from '../../models/task-dto';

export const taskActions = createActionGroup({
  source: 'Task',
  events: {
    load: emptyProps(),
    loadSuccess: props<{ payload: TaskDTO[] }>(),
    loadFail: emptyProps(),
    addTask: props<{ payload: TaskDTO }>(),
    addTaskSuccess: props<{ payload: TaskDTO }>(),
    addTaskFail: emptyProps(),
    deleteTask: props<{ id: string }>(),
    deleteTaskSuccess: props<{ id: string }>(),
    deleteTaskFail: emptyProps(),
    updateTask: props<{
      payload: {
        id: string;
        task: TaskDTO;
      };
    }>(),
    updateTaskSuccess: props<{
      payload: {
        id: string;
        task: TaskDTO;
      };
    }>(),
    updateTaskFailed: emptyProps(),
  },
});
