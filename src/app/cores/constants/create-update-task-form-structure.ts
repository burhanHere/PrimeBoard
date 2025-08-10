export const CreateUpdateTaskFormStructure = {
  formControls: [
    {
      formControlName: 'title',
      label: 'Title',
      type: 'text',
      placeholder: 'Title',
      defaultValue: '',
      validators: {
        required: true,
      },
    },
    {
      formControlName: 'description',
      label: 'Description',
      type: 'textarea',
      defaultValue: '',
      placeholder: 'Description',
      validators: {
        required: true,
      },
    },
  ],
};
