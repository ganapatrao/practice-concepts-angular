import { createReducer, on } from '@ngrx/store';
import { staffActions } from './staff.action';
import { initialState } from './staff.state';

export const staffReducer = createReducer(
  initialState,
  // Replace the entire employee list
  on(staffActions.setStaff, (_state, { staff }) => staff),
  // Add a new employee
  //state = current employee array. staff = new employee from the Action payload.
  on(staffActions.addStaff, (state, { staff }) => [...state, staff]),
  // Update the department for the employee with the matching ID.
  on(staffActions.updateDepartment, (state, { id, department }) =>
    state.map((employee) =>
      employee.id === id ? { ...employee, department } : employee,
    ),
  ),
    // Increase salary for the employee with the matching ID
  on(staffActions.increaseSalary1, (state, { id, amount }) =>
    state.map((employee) =>
      employee.id === id
        ? { ...employee, salary: employee.salary + amount }
        : employee,
    ),
  ),
  on(staffActions.clearStaff, () => []),
  on(staffActions.deleteStaff, (state, { id }) =>
    state.filter((employee) => employee.id !== id),
  )
);
