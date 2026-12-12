import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { staff } from './staff.model';

// createActionGroup keeps actions for one feature together. The source is used
// as a prefix in the generated action types, for example: [Staff] Increase Salary.
export const staffActions = createActionGroup({
  source: 'Staff',
  events: {
    // Pass the new staff record as the action payload.
    'Set Staff': props<{ staff: staff[] }>(),
    'add Staff': props<{ staff: staff }>(),
    'Update Department': props<{ id: number; department: string }>(),

    // No payload is needed for this action.
    'Clear Staff': emptyProps(),

    // Pass the amount to add to the current salary.
    'Increase Salary1': props<{id :number, amount: number }>(),
    'delete Staff': props<{id :number}>(),
  },
});

/*
Equivalent actions written individually with createAction:

import { createAction, props } from '@ngrx/store';
import { staff } from './staff.model';

export const setStaff = createAction(
  '[Staff] Set Staff',
  props<{ staff: staff }>(),
);

export const clearStaff = createAction('[Staff] Clear Staff');

export const increaseSalary = createAction(
  '[Staff] Increase Salary',
  props<{ amount: number }>(),
);
*/

// destructuring
// (state, amount)	amount.amount
// (state, { amount })	amount

// destructuring
// const employee = {
//   id: 1,
//   name: 'Rahul',
//   salary: 50000
// };

// without object destructuring
// const name = employee.name;
// const salary = employee.salary;

// console.log(name);   // Rahul
// console.log(salary); // 50000


// with destructuring
// const { name, salary } = employee;

// console.log(name);   // Rahul
// console.log(salary); // 50000
