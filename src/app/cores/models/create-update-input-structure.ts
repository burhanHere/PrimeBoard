export interface CreateUpdateInputStructure {
  formStructure: any;
  update: boolean|null;
  formData:{formControlName:string,value:string}[]
}
