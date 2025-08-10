import {
  Directive,
  inject,
  Input,
  OnInit,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { HasPersissionInputPrems } from '../../../cores/models/hasPermissionInputPrems';
import { Store } from '@ngrx/store';
import { Permission } from '../../../cores/models/permission';
import { selectPermissionByName } from '../../../cores/store/premission/permission-selector';

@Directive({
  selector: '[hasPersission]',
})
export class HasPersission implements OnInit {
  @Input() hasPersission: HasPersissionInputPrems;
  private templateRef: TemplateRef<any> = inject(TemplateRef);
  private viewContainerRef: ViewContainerRef = inject(ViewContainerRef);
  private store: Store = inject(Store);

  constructor() {
    this.hasPersission = {
      permissionName: '',
    };
  }

  ngOnInit(): void {
    this.store
      .select(
        selectPermissionByName({
          permissionName: this.hasPersission.permissionName,
        })
      )
      .subscribe((response: Permission | undefined) => {
        if (response) {
          this.viewContainerRef.createEmbeddedView(this.templateRef);
        } else {
          this.viewContainerRef.clear();
        }
      });
  }
}
