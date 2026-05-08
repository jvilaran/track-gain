import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ExerciseTypesPage } from './exercise-types.page';

const routes: Routes = [
  {
    path: '',
    component: ExerciseTypesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExerciseTypesPageRoutingModule {}
