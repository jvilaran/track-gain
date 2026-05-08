import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExerciseTypesPageRoutingModule } from './exercise-types-routing.module';

import { ExerciseTypesPage } from './exercise-types.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExerciseTypesPageRoutingModule
  ],
  declarations: [ExerciseTypesPage]
})
export class ExerciseTypesPageModule {}
