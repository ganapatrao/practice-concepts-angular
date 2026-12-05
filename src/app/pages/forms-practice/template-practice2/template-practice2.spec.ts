import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplatePractice2 } from './template-practice2';

describe('TemplatePractice2', () => {
  let component: TemplatePractice2;
  let fixture: ComponentFixture<TemplatePractice2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplatePractice2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplatePractice2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
