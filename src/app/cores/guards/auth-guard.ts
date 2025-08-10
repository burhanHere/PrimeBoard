import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { Store } from '@ngrx/store';
import {
  selectPermissionByName,
  selectPermissions,
} from '../store/premission/permission-selector';
import { Permission } from '../models/permission';
import { map, take } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const store: Store = inject(Store);

  const requiredPermissions =
    (route.data?.['permitOnlyWithPermissions'] as string[]) ?? [];

  return store.select(selectPermissions).pipe(
    take(1),
    map((userPermissions: Permission[] = []) => {
      const userPermissionNames = userPermissions.map((p) => p.permissionName);
      const hasAll = requiredPermissions.every((rp) =>
        userPermissionNames.includes(rp)
      );
      return hasAll;
    })
  );
};
