import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanActivateChildFn, CanActivateFn, RouterStateSnapshot, provideRouter } from '@angular/router';

import { authChildGuard, authGuard } from './auth-guard';

describe('authGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});

describe('authChildGuard', () => {
  const executeGuard: CanActivateChildFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authChildGuard(...guardParameters));

  beforeEach(() => {
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('role', 'template-practice');
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
  });

  afterEach(() => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('role');
  });

  it('allows template-practice users to open template-practice2', () => {
    const route = { routeConfig: { path: 'template-practice2' } } as ActivatedRouteSnapshot;

    expect(executeGuard(route, {} as RouterStateSnapshot)).toBeTrue();
  });
});
