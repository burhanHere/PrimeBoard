import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';

@Component({
  standalone: true,
  selector: 'app-confirmation-dialog',
  imports: [Button, Dialog],
  templateUrl: './confirmation-dialog.html',
  styleUrl: './confirmation-dialog.css',
})
export class ConfirmationDialog {
  @Output() close = new EventEmitter<boolean>();
  @Output() deleteConfirmation = new EventEmitter<boolean>();
  @Input() message: string = '';

  public visible = true;

  public emitClose(): void {
    this.visible = false;
    this.close.emit(false);
  }

  public action(input: boolean): void {
    // Logic to handle form submission
    console.log('Form submitted: ', input);
    this.deleteConfirmation.emit(input);
    this.emitClose();
  }
}
