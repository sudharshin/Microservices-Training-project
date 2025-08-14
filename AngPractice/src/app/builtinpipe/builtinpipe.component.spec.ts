import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuiltinpipeComponent } from './builtinpipe.component';

describe('BuiltinpipeComponent', () => {
  let component: BuiltinpipeComponent;
  let fixture: ComponentFixture<BuiltinpipeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuiltinpipeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuiltinpipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
