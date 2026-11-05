import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormPractice } from './reactive-form-practice';

describe('ReactiveFormPractice', () => {
  let component: ReactiveFormPractice;
  let fixture: ComponentFixture<ReactiveFormPractice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormPractice],
    }).compileComponents();

    fixture = TestBed.createComponent(ReactiveFormPractice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with the required fields invalid', () => {
    expect(component).toBeTruthy();
    expect(component.employeeForm.invalid).toBeTrue();
  });

  it('should show validation feedback after an invalid submit', () => {
    component.onSubmit();
    fixture.detectChanges();

    expect(component.employeeForm.controls.employeeName.touched).toBeTrue();
    expect(fixture.nativeElement.textContent).toContain('Employee name is required.');
    expect(fixture.nativeElement.textContent).toContain(
      'Select at least one preferred work mode.',
    );
  });

  it('should show one blank experience group initially and add another on request', () => {
    expect(component.experiences.length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('.experience-row').length).toBe(1);

    component.addExperience();
    fixture.detectChanges();

    expect(component.experiences.length).toBe(2);
    expect(component.experiences.at(1).getRawValue()).toEqual({
      companyName: '',
      yearsOfExperience: null,
    });
    expect(fixture.nativeElement.querySelectorAll('.experience-row').length).toBe(2);
  });

  it('should display the initial address group', () => {
    expect(component.addresses.length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('.address-row input').length).toBe(4);
  });

  it('should remove the selected address row', () => {
    component.addAddress();
    component.addresses.at(0).controls.street.setValue('First Street');
    fixture.detectChanges();

    const removeButton = fixture.nativeElement.querySelector(
      '.remove-address-button',
    ) as HTMLButtonElement;
    removeButton.click();
    fixture.detectChanges();

    expect(component.addresses.length).toBe(1);
    expect(component.addresses.at(0).getRawValue().street).toBe('');
    expect(fixture.nativeElement.querySelectorAll('.address-row').length).toBe(1);
  });

  it('should submit the employee and selected checkbox values', () => {
    component.employeeForm.patchValue({
      employeeName: 'Alex Smith',
      employeeEmail: 'alex@example.com',
      department: 'Angular',
      gender: 'female',
      termsAndCondition: true,
    });
    component.employeeForm.controls.skills.at(0).setValue(true);
    component.employeeForm.controls.workModes.at(2).setValue(true);
    component.experiences.at(0).setValue({
      companyName: 'Acme',
      yearsOfExperience: 3,
    });
    const log = spyOn(console, 'log');

    component.onSubmit();

    expect(component.employeeForm.valid).toBeTrue();
    expect(log).toHaveBeenCalledWith('Form submitted with employee data:', {
      employeeName: 'Alex Smith',
      employeeEmail: 'alex@example.com',
      department: 'Angular',
      gender: 'female',
      selectedSkills: ['Angular'],
      termsAndCondition: true,
      workModePreferred: ['Hybrid'],
      experiences: [{ companyName: 'Acme', yearsOfExperience: 3 }],
      addresses: [{ street: '', city: '', state: '', zipCode: '' }],
    });
  });
});
