import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectStaff, selectStaffById } from '../staff.selectors';
import { staffActions } from '../staff.action';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-staff',
  imports: [AsyncPipe],
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class Staff {

   private store = inject(Store);

  // Select the full staff array to render the employee list.
  staff$ = this.store.select(selectStaff);

  // Initially show employee ID 1 in the selected employee details.
  selectedStaff$ = this.store.select(selectStaffById(1));

  // When a row's View button is clicked, select that employee by ID.
  // The details section receives only that employee, not the full array.
  viewStaff(id: number) {
    this.selectedStaff$ = this.store.select(selectStaffById(id));
  }

  // 1. Add Rahul to the Store
  setStaff() {
    this.store.dispatch(
      staffActions.setStaff({
        staff: [{
          id: 1,
          name: 'Rahul',
          department: 'IT',
          salary: 50000,
        }, {
          id: 2,
          name: 'Ram',
          department: 'IT',
          salary: 80000,
        }, {
          id: 4,
          name: 'Priya',
          department: 'Finance',
          salary: 70000,
        }],
      })
    );
  }

  // Add one employee to the existing staff list.
  addStaff() {
    this.store.dispatch(
      staffActions.addStaff({
        staff: {
          id: 3,
          name: 'Aisha',
          department: 'HR',
          salary: 60000,
        },
      }),
    );
  }

  updateDepartment(id: number) {
    this.store.dispatch(
      staffActions.updateDepartment({ id, department: 'Finance' }),
    );
  }

  // 2. Increase salary by ₹5,000
  increaseSalary() {
    this.store.dispatch(
      staffActions.increaseSalary1({ id: 1, amount: 5000 })
    );
  }

  // 3. Clear Staff
  clearStaff() {
    this.store.dispatch(staffActions.clearStaff());
  }

  deleteStaff(id:number){
    this.store.dispatch(staffActions.deleteStaff({id}));
  }

}
