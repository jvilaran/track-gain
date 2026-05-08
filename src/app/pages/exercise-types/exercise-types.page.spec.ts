import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExerciseTypesPage } from './exercise-types.page';

describe('ExerciseTypesPage', () => {
  let component: ExerciseTypesPage;
  let fixture: ComponentFixture<ExerciseTypesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ExerciseTypesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
