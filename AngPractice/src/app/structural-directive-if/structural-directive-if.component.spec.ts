import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralDirectiveIfComponent } from './structural-directive-if.component';

describe('StructuralDirectiveIfComponent', () => {
  let component: StructuralDirectiveIfComponent;
  let fixture: ComponentFixture<StructuralDirectiveIfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectiveIfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StructuralDirectiveIfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
