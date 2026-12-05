import { Component } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

const atLeastOneSelected: ValidatorFn = (control: AbstractControl): ValidationErrors | null =>
  Array.isArray(control.value) && control.value.some(Boolean) ? null : { required: true };

@Component({
  selector: 'app-reactive-form-practice',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form-practice.html',
  styleUrl: './reactive-form-practice.css',
})
export class ReactiveFormPractice {
  readonly availableSkills = ['Angular', 'React', 'Node.js'];
  readonly departments = ['Angular', 'React', 'Node.js'];
  readonly workModes = ['WFH', 'WFO', 'Hybrid'];

  private createExperienceGroup() {
    return new FormGroup({
      companyName: new FormControl('', { nonNullable: true }),
      yearsOfExperience: new FormControl<number | null>(null),
    });
  }

  private createAddressGroup() {
    return new FormGroup({
      street: new FormControl('', { nonNullable: true }),
      city: new FormControl('', { nonNullable: true }),
      state: new FormControl('', { nonNullable: true }),
      zipCode: new FormControl('', { nonNullable: true }),
    });
  }

  readonly employeeForm = new FormGroup({
    employeeName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    employeeEmail: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    department: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    gender: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    
    skills: new FormArray(
      this.availableSkills.map(() => new FormControl(false, { nonNullable: true })),
    ),
    termsAndCondition: new FormControl(false, {
      nonNullable: true,
      validators: [Validators.requiredTrue],
    }),
    workModes: new FormArray(
      this.workModes.map(() => new FormControl(false, { nonNullable: true })),
      { validators: [atLeastOneSelected] },
    ),
    experiences: new FormArray<
      FormGroup<{
        companyName: FormControl<string>;
        yearsOfExperience: FormControl<number | null>;
      }>
    >([this.createExperienceGroup()]),
    //formarray dont have key value it has element of array so we can use formgroup to create key value pair inside formarray
    address: new FormArray([
      new FormGroup({
        street: new FormControl('', { nonNullable: true }),
        city: new FormControl('', { nonNullable: true }),
        state: new FormControl('', { nonNullable: true }),
        zipCode: new FormControl('', { nonNullable: true }),
      }),
    ]),
  });

  get experiences() {
    return this.employeeForm.controls.experiences; //controls is a property of formgroup which contains all the controls of formgroup
  }

  get addresses() {
    return this.employeeForm.controls.address;
  }

  addAddress(): void {
    this.addresses.push(this.createAddressGroup());
  }

  removeAddress(index: number): void {
    this.addresses.removeAt(index);
  }

  addExperience(): void {
    this.experiences.push(this.createExperienceGroup());
  }

  onSubmit(): void {
    console.log('FormGroup:', this.employeeForm);
    console.log('Controls:', this.employeeForm.controls);
    console.log('Form values:', this.employeeForm.getRawValue());
    console.log('Experience FormArray:', this.employeeForm.controls.experiences);
    console.log('Experience rows:', this.employeeForm.controls.experiences.controls);
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const formValue = this.employeeForm.getRawValue();
    const employee = {
      employeeName: formValue.employeeName,
      employeeEmail: formValue.employeeEmail,
      department: formValue.department,
      gender: formValue.gender,
      selectedSkills: formValue.skills.flatMap((selected, index) =>
        selected ? [this.availableSkills[index]] : [],
      ),
      termsAndCondition: formValue.termsAndCondition,
      workModePreferred: formValue.workModes.flatMap((selected, index) =>
        selected ? [this.workModes[index]] : [],
      ),
      experiences: formValue.experiences,
      addresses: formValue.address,
    };

    console.log('Form submitted with employee data:', employee);

    //which looks like
    //     {
    //   employeeName: 'Alex Smith',
    //   employeeEmail: 'alex@example.com',
    //   department: 'Angular',
    //   gender: 'female',
    //   selectedSkills: ['Angular', 'Node.js'],
    //   termsAndCondition: true,
    //   workModePreferred: ['WFH'],
    //   experiences: [
    //     { companyName: 'Acme', yearsOfExperience: 3 }
    //   ],
    //   addresses: [
    //     { street: '1 Main St', city: 'Toronto', state: 'Ontario', zipCode: 'A1B 2C3' }
    //   ]
    // }
  }
}
