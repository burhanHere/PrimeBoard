import { createFeatureSelector, createSelector } from '@ngrx/store';
import { Permission } from '../../models/permission';
export const selectPermissions =
  createFeatureSelector<Permission[]>('permissions');

export const selectPermissionByName = (inputPermission: Partial<Permission>) =>
  createSelector(selectPermissions, (permissions) => {
    return permissions.find(
      (permission: Permission) =>
        permission.permissionName === inputPermission.permissionName
    );
  });
