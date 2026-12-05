import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactivePractice2 } from './reactive-practice2';

describe('ReactivePractice2', () => {
  let component: ReactivePractice2;
  let fixture: ComponentFixture<ReactivePractice2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactivePractice2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReactivePractice2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
