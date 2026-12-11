import { Component, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { selectStaff } from '../staff.selectors';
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

  // READ data from NgRx Store
  staff$ = this.store.select(selectStaff);

  // 1. Add Rahul to the Store
  setStaff() {
    this.store.dispatch(
      staffActions.setStaff({
        staff: {
          id: 1,
          name: 'Rahul',
          department: 'IT',
          salary: 50000,
        },
      })
    );
  }

  // 2. Increase salary by ₹5,000
  increaseSalary() {
    this.store.dispatch(
      staffActions.increaseSalary1({ amount: 5000 })
    );
  }

  // 3. Clear Staff
  clearStaff() {
    this.store.dispatch(staffActions.clearStaff());
  }

}
