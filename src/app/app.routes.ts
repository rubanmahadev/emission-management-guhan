import { Routes } from '@angular/router';
import { EmissionCalc } from './emission-calc/emission-calc';

export const routes: Routes = [
    {
        path:'', redirectTo:'emission-calc', pathMatch:'full'
    },
    {
        path:'emission-calc', component:EmissionCalc
    }
];
