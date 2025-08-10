import { createReducer, on } from '@ngrx/store';
import { TaskDTO } from '../../models/task-dto';
import { taskActions } from './task-action';

const initialState: TaskDTO[] = [];

export const taskReducer = createReducer(
  initialState,
  on(taskActions.loadSuccess, (state, action) => {
    return action.payload;
  }),
  on(taskActions.loadFail, (state, action) => {
    return [];
  }),
  on(taskActions.deleteTaskSuccess, (state, action) => {
    const targetItem = state.find((x) => x.id === action.id);
    if (targetItem) {
      return state.filter((x) => x.id !== targetItem.id);
    } else {
      return state;
    }
  }),
  on(taskActions.addTaskSuccess, (state, action) => {
    return [...state, action.payload];
  }),
  on(taskActions.addTaskFail, (state, action) => {
    return state;
  }),
  on(taskActions.updateTaskSuccess, (state, action) => {
    const haveTarget = state.find((x) => x.id === action.payload.id);
    if (haveTarget) {
      return state.map((x) => {
        return x.id === haveTarget.id
          ? {
              ...haveTarget,
              title: action.payload.task.title,
              description: action.payload.task.description,
            }
          : x;
      });
    } else {
      return state;
    }
  }),
  on(taskActions.updateTaskFailed, (state, action) => {
    return state;
  })
);
