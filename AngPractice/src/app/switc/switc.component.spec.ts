import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SwitcComponent } from './switc.component';

describe('SwitcComponent', () => {
  let component: SwitcComponent;
  let fixture: ComponentFixture<SwitcComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SwitcComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SwitcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
