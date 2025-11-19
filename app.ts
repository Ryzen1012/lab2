import { Component } from '@angular/core';
import { Header } from './header';
import { Skills } from './skills';
import { Footer } from './footer';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [Header, Skills, Footer]   // <-- import child standalone components
})
export class App { }
