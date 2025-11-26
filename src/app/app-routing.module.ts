import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { MatrixComponent } from './components/matrix/matrix.component';
import { CursoComponent } from './components/curso/curso.component';


const routes: Routes = [
  {path:'Bienvenidos_a_la_Matrix', component:MatrixComponent},
  {path:'Informacion_del_Curso', component:CursoComponent},
  {path: '', redirectTo: '/Bienvenidos_a_la_Matrix', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
