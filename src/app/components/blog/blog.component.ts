import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { INoticia } from '../../interfaces/inoticia.interface';

@Component({
  selector: 'app-blog',
  imports: [FormsModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})

export class BlogComponent {
 noticia: INoticia = {
  titulo: '',
  imagen: '',
  cuerpo: '',
  fecha: ''
 };

 arrayNoticias: INoticia[] = [
  {
    imagen: 'https://img.freepik.com/fotos-premium/carpeta-computadora-digital-abstracta-engranajes-malla-poligonal-flechas-gestion-proyectos-icono-gestion-datos-carpeta-objetivos-proyecto-concepto-gestion-tareas-renderizacion-3d_670147-87561.jpg',
    titulo: 'Noticia de bienvenida a la actividad 5 de Angular',
    cuerpo: 'Esta primera noticia es un ejemplo de cómo Angular va a maquetar la noticia generada en la sección "Crea tu propia noticia". Para ello deberás introducir un título, una imagen (en formato URL) y un cuerpo de texto. Posteriormente, al hacer clic en el botón "Generar noticia", la noticia se añadirá en esta sección de noticias a continuación de estas dos primeras noticias de ejemplo. La fecha de publicación no es necesaria añadirla, ya que se generará automáticamente al crear la noticia.',
    fecha: '15/02/2026, 09:30:00'
  },
  {
    imagen: 'https://i.ytimg.com/vi/Wjj8fluz6rk/maxresdefault.jpg',
    titulo: 'Angular: Framework moderno para aplicaciones web',
    cuerpo: 'Angular es un framework de desarrollo frontend mantenido por Google que permite crear aplicaciones web dinámicas, escalables y estructuradas. Está basado en TypeScript y utiliza una arquitectura basada en componentes, lo que facilita la reutilización de código y el mantenimiento del proyecto. Además, incorpora herramientas como el data binding bidireccional, directivas estructurales, servicios e inyección de dependencias, que ayudan a construir aplicaciones robustas y organizadas. Gracias a su CLI oficial, los desarrolladores pueden generar componentes, servicios y módulos de forma rápida, optimizando el flujo de trabajo.',
    fecha: '17/02/2026, 22:15:00'
  }
 ];

  isValidURL(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch (error) {
      return false;
    }
  }

 guardarNoticia(){
  if(!this.noticia.titulo || !this.noticia.imagen || !this.noticia.cuerpo) {
    alert('Por favor, completa todos los campos de la noticia.');
    return;
  };

  if (!this.isValidURL(this.noticia.imagen)) {
    alert('Por favor, ingresa una URL válida para la imagen.');
    return;
  }

  const nuevaNoticia = {
    ...this.noticia,
    fecha: new Date().toLocaleString()
  };

  this.arrayNoticias.push(nuevaNoticia);

  this.noticia = {
    titulo: '',
    imagen: '',
    cuerpo: '',
    fecha: ''
  }
 }
}
