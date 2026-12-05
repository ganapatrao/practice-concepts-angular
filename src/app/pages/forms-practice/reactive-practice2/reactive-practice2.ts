import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-practice2',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-practice2.html',
  styleUrl: './reactive-practice2.css',
})
export class ReactivePractice2 {
  employeeForm = new FormGroup({
    employeeName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    employeeEmail: new FormControl('', {
      validators: [Validators.required, Validators.email],
    }),
    age: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(18)],
    }),
    gender: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
     department: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    experience: new FormArray([new FormControl('')], {
      validators: [Validators.required],
    }),
    skills: new FormArray(
      [
        new FormGroup({
          skillName: new FormControl('', {
            nonNullable: true,
            validators: [Validators.required],
          }),
          experience: new FormControl<number | null>(null, {
            validators: [Validators.required, Validators.min(0)],
          }),
        }),
      ],
      { validators: [Validators.required] },
    ),
  });


  get experiences():FormArray{
    return this.employeeForm.get('experience') as FormArray
  }

  get skillForms(): FormArray {
    return this.employeeForm.controls.skills;
  }

  removeExperience(index: number){
    this.experiences.removeAt(index);
  }

  addExperience(){
    this.experiences.push(new FormControl(''));
  }

  addSkill(): void {
    this.skillForms.push(
      new FormGroup({
        skillName: new FormControl('', {
          nonNullable: true,
          validators: [Validators.required],
        }),
        experience: new FormControl<number | null>(null, {
          validators: [Validators.required, Validators.min(0)],
        }),
      }),
    );
  }

  removeSkill(index: number): void {
    this.skillForms.removeAt(index);
  }

  submitdata(){
    console.log('Final employee:', this.employeeForm.value);
    alert(JSON.stringify(this.employeeForm.value, null, 2));
  }

}
