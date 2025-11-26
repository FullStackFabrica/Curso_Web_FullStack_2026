import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';


import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';


@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent implements OnInit {

  @ViewChild('formulario', { static: false }) formulario!: ElementRef<HTMLFormElement>;

  faInstagram = faInstagram;
  faGithub = faGithub;
  faLinkedin = faLinkedin;

   constructor() {}

  ngOnInit(): void {
  }

  onEnviar(form: HTMLFormElement): void {
  // Espera un momento a que se envíe a Formspree antes de resetear
  setTimeout(() => {
    form.reset();
  }, 500);
}

}