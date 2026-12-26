import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmissionCalc } from './emission-calc';

describe('EmissionCalc', () => {
  let component: EmissionCalc;
  let fixture: ComponentFixture<EmissionCalc>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmissionCalc],
    }).compileComponents();

    fixture = TestBed.createComponent(EmissionCalc);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
