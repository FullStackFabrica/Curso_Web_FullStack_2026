import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-matrix',
  templateUrl: './matrix.component.html',
  styleUrls: ['./matrix.component.css']
})
export class MatrixComponent implements OnInit {

  sparks = Array.from({ length: 60 });
  isFadingOut = false;
  isFadingToBlack = false;
  mensajeActual: { titulo: string; parrafo: string } = { titulo: '', parrafo: '' };
  mostrarTarjeta = false;
  escribiendo = false;
  mensajeCompleto = {
    titulo: 'Bienvenido a la Matrix',
    parrafo: 'Todo lo que ves es una simulación controlada por líneas de código.<br> Si quieres ir por la información del curso, sigue el conejo blanco.'
  };
  mostrarConejo:boolean=false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.initMatrixEffect();
    //this.mostrarTarjeta = true;
    this.escribiendo = true;

      // Esperar 2 segundos antes de mostrar la tarjeta
    setTimeout(() => {
      this.mostrarTarjeta = true;

      // Iniciar efecto de escritura
      this.typeWriterEffect(this.mensajeCompleto.titulo, 'titulo', 0, () => {
        this.typeWriterEffect(this.mensajeCompleto.parrafo, 'parrafo', 0, () => {
          this.escribiendo = false;

          // Mostrar conejo con retraso de 2 segundos
          setTimeout(() => {
            this.mostrarConejo = true;
          }, 2000);
        });
      });
    }, 4000); // retraso de 2 segundos para que aparezca la tarjeta
  }  

  typeWriterEffect(text: string, campo: 'titulo' | 'parrafo', i: number = 0, callback?: () => void): void {
    if (i < text.length) {
      this.mensajeActual = {
        ...this.mensajeActual,
        [campo]: this.mensajeActual[campo] + text.charAt(i)
      };
      setTimeout(() => {
        this.typeWriterEffect(text, campo, i + 1, callback);
      }, 50); // velocidad
    } else if (callback) {
      callback();
    }
  }

  initMatrixEffect(): void {
    const canvas = document.getElementById('matrix-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ajustar tamaño
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const letters = 'アァイィウヴエカガキクケコサシスセソABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.split('');
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array.from({ length: columns }, () => 1); // ✅ TypeScript infiere number[]

    function draw() {
      if (!ctx) return;
      if (!canvas) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0F0';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    setInterval(draw, 33);
  }

  irAOtraPagina() {
    this.isFadingToBlack = true;
    setTimeout(() => {
     this.router.navigate(['/Informacion_del_Curso']);
    }, 2000); // esperar 1 segundo para el fade
  }


}
