import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

//Componentes
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { NavComponent } from './components/nav/nav.component';
import { ProyectosComponent } from './components/proyectos/proyectos.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ContactoComponent } from './components/contacto/contacto.component';
import { FooterComponent } from './components/footer/footer.component';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { MatrixComponent } from './components/matrix/matrix.component';
import { ModalidadComponent } from './components/modalidad/modalidad.component';
import { ContenidosComponent } from './components/contenidos/contenidos.component';
import { CursoComponent } from './components/curso/curso.component';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    NavComponent,
    ProyectosComponent,
    SidebarComponent,
    SkillsComponent,
    ContactoComponent,
    FooterComponent,
    MatrixComponent,
    ModalidadComponent,
    ContenidosComponent,
    CursoComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    FontAwesomeModule,
     
  ],
  
  bootstrap: [AppComponent]
})
export class AppModule { }
