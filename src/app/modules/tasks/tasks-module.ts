import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TasksRoutingModule } from './tasks-routing-module';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CreateUpdate } from '../../shared/components/create-update/create-update';
import { ConfirmationDialog } from '../../shared/components/confirmation-dialog/confirmation-dialog';
import { Toast } from 'primeng/toast';
import { ConfirmDialog } from 'primeng/confirmdialog';
import { Dialog } from 'primeng/dialog';
import { MessageService } from 'primeng/api';
import { TaskList } from './task-list/task-list';
import { CardModule } from 'primeng/card';
import { TaskDetail } from './task-detail/task-detail';
import { TagModule } from 'primeng/tag';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';
import { provideState } from '@ngrx/store';
import { taskReducer } from '../../cores/store/task/task-reducer';
import { provideEffects } from '@ngrx/effects';
import { TaskEffects } from '../../cores/store/task/task-effect';
import { permissionReducer } from '../../cores/store/premission/permission-reducer';
import { HasPersission } from '../../shared/directives/has-permission/has-persission';

@NgModule({
  declarations: [TaskList, TaskDetail],
  imports: [
    CommonModule,
    TasksRoutingModule,
    TableModule,
    ButtonModule,
    CreateUpdate,
    ConfirmationDialog,
    Toast,
    ConfirmDialog,
    Dialog,
    CardModule,
    TagModule,
    ChipModule,
    DividerModule,
    HasPersission,
  ],
  providers: [
    MessageService,
    provideState('tasks', taskReducer),
    provideEffects(TaskEffects),
    provideState('permissions', permissionReducer),
  ],
})
export class TaskModule {}
