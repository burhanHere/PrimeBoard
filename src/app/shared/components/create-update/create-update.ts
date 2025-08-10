import { CommonModule } from '@angular/common';
import {
  Component,
  Output,
  EventEmitter,
  Input,
  OnInit,
  ChangeDetectorRef,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { FloatLabel } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { TaskDTO } from '../../../cores/models/task-dto';
import { CreateUpdateInputStructure } from '../../../cores/models/create-update-input-structure';

@Component({
  standalone: true,
  selector: 'app-create-update',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Button,
    Dialog,
    TextareaModule,
    FloatLabel,
    InputTextModule,
  ],
  templateUrl: './create-update.html',
  styleUrl: './create-update.css',
})
export class CreateUpdate implements OnInit {
  @Output() close = new EventEmitter<boolean>();
  @Input() data: CreateUpdateInputStructure;
  @Output() formSubmitted = new EventEmitter<{
    submitForm: boolean;
    task: TaskDTO | null;
  }>();

  public visible = true;
  public createUpdateFrom: FormGroup;
  public formControls: any[];

  constructor(private cdr: ChangeDetectorRef) {
    this.createUpdateFrom = new FormGroup({});
    this.formControls = [];
    this.data = {
      formStructure: {},
      update: false,
      formData: [],
    };
  }

  ngOnInit(): void {
    this.formControls = this.data.formStructure?.formControls;
    console.log('Form Controls:', this.formControls);
    this.constructForm();
    console.log(this.createUpdateFrom.value);
  }

  public constructForm(): void {
    this.formControls.forEach((field: any) => {
      // setup validators based on the field configuration
      const validators = [];
      if (field.validators?.required) {
        validators.push(Validators.required);
      }
      // adding form control to the form group
      this.createUpdateFrom.addControl(
        field.formControlName,
        new FormControl(field.defaultValue, validators)
      );
    });
    if (this.data.update) {
      this.data.formData.forEach((item) => {
        this.createUpdateFrom.get(item.formControlName)?.setValue(item.value);
      });
    }
  }

  public emitClose() {
    this.visible = false;
    this.formSubmitted.emit({ submitForm: false, task: null });
    this.close.emit(false);
  }

  public submit() {
    // Logic to handle form submission
    console.log('from data: ', this.createUpdateFrom.value);
    console.log('from data: ', this.createUpdateFrom.errors);
    if (this.createUpdateFrom.invalid) {
      this.formSubmitted.emit({ submitForm: false, task: null });
      this.createUpdateFrom.markAllAsTouched();
    } else {
      const task: TaskDTO = {
        id: '',
        title: this.createUpdateFrom.value.title || '',
        description: this.createUpdateFrom.value.description || '',
        createdDate: new Date('00-00-0000'),
      };
      this.formSubmitted.emit({ submitForm: true, task: task });
      this.emitClose();
    }
  }
}
