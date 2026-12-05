import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-practice2',
  imports: [FormsModule],
  templateUrl: './template-practice2.html',
  styleUrl: './template-practice2.css',
})
export class TemplatePractice2 {
  onSkillchange(selectedSkill: string, event: Event) {
    const checkbox = event.target as HTMLInputElement;
    if (checkbox.checked) {
      this.selectedSkills.push(selectedSkill);
    } else {
      this.selectedSkills = this.selectedSkills.filter((skill) => skill !== selectedSkill);
      // or splice selected, 1
    }
  }
  employee = {
    id: 0,
    name: '',
    email: '',
    age: 0,
    gender: '',
    department: '',
    joiningDate: '',
    isPermanent: false,
  };

  selectedSkills: string[] = ["Angular"];

  availableSkills = ['Angular', 'React', 'Node.js'];

  submit(formvalue: NgForm): void {
    const finalEmployee = {
      ...formvalue.value,
      selectedSkills: this.selectedSkills,
    };
    console.log('Final employee:', finalEmployee);
    alert(JSON.stringify(finalEmployee, null, 2));
  }
}
