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
    titulo: 'Primera Noticia',
    imagen: 'https://placehold.co/600x400',
    cuerpo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc bibendum commodo.',
    fecha: '15/02/2026'
  },
  {
    titulo: 'Segunda Noticia',
    imagen: 'https://placehold.co/600x400',
    cuerpo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec vel sapien eget nunc bibendum commodo.',
    fecha: '20/02/2026'
  }
 ];

}
