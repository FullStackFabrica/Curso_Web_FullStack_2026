import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';


import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {
  faInstagram = faInstagram;
  faGithub = faGithub;
  faLinkedin = faLinkedin;

  constructor() { }

  ngOnInit(): void {
  }

  @ViewChild('textoAnimado') texto!: ElementRef;

  ngAfterViewInit() {
    this.repetirAnimacion();
    setInterval(() => this.repetirAnimacion(), 5000); // cada 5 segundos
  }

  repetirAnimacion() {
    const el = this.texto.nativeElement;
    el.style.animation = 'none';        // resetear animación
    void el.offsetWidth;                 // forzar reflow
    el.style.animation = 'escribir 2s steps(17) forwards'; // volver a aplicar
  }

}
