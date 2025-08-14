import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralDirectiveNgforComponent } from './structural-directive-ngfor.component';

describe('StructuralDirectiveNgforComponent', () => {
  let component: StructuralDirectiveNgforComponent;
  let fixture: ComponentFixture<StructuralDirectiveNgforComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectiveNgforComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StructuralDirectiveNgforComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
