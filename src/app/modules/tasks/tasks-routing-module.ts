import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskList } from './task-list/task-list';
import { TaskDetail } from './task-detail/task-detail';
import { authGuard } from '../../cores/guards/auth-guard';

const routes: Routes = [
  { path: '', redirectTo: 'tasklist', pathMatch: 'full' },
  { path: 'tasklist', component: TaskList, title: 'Task List' },
  {
    path: 'taskdetail',
    component: TaskDetail,
    title: 'Task Detail',
    data: {
      permitOnlyWithPermissions: ['VIEW_TASK_DETAILS'],
    },
    // canActivate:[authGuard]
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TasksRoutingModule {}
