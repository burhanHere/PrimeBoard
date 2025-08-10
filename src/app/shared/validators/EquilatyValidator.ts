import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

export function validateEqual(targetFormControl: AbstractControl): ValidatorFn {
  return (sourceFromControl: AbstractControl): ValidationErrors | null => {
    if (!targetFormControl || !sourceFromControl) {
      return null;
    }
    if (targetFormControl.value === sourceFromControl.value) {
      return null;
    }
    return { valueMisMatch: true };
  };
}
