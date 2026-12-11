import { createReducer, on } from '@ngrx/store';
import { staffActions } from './staff.action';
import { initialState } from './staff.state';

export const staffReducer = createReducer(
  initialState,
  on(staffActions.setStaff, (_state, { staff }) => staff),
  on(staffActions.increaseSalary1, (state, { amount }) => ({
    ...state,
    salary: state.salary + amount,
  })),
  on(staffActions.clearStaff, () => initialState),
);
