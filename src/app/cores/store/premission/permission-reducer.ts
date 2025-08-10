import { createReducer } from '@ngrx/store';
import { Permission } from '../../models/permission';

const initialState: Permission[] = [
  {
    permissionName: 'CREATE_TASK',
  },
  {
    permissionName: 'UPDATE_TASK',
  },
  {
    permissionName: 'DELETE_TASK',
  },
  // {
  //   permissionName: 'VIEW_TASK_DETAILS',
  // },
];

export const permissionReducer = createReducer(initialState);
