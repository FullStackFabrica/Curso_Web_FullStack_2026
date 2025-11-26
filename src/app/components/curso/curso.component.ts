import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-curso',
  templateUrl: './curso.component.html',
  styleUrls: ['./curso.component.css']
})
export class CursoComponent implements OnInit {

  showFade = true;

  constructor() { }

  ngOnInit(): void {
    setTimeout(() => {
      this.showFade = false;  // después de 1s oculta el fade negro y muestra la página
    }, 200); // duración igual que la animación CSS
}

}
