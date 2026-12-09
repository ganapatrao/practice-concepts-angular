import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignalBasic1 } from './signal-basic1';

describe('SignalBasic1', () => {
  let component: SignalBasic1;
  let fixture: ComponentFixture<SignalBasic1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalBasic1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignalBasic1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
