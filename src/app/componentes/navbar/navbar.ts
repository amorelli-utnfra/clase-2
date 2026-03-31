import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  constructor(private router: Router) { }

  name = 'Angular';

  onContactClick() {
    console.log('Contacto clicked');
    this.name = localStorage.getItem('contacto') || 'Angular';
    localStorage.setItem('contacto', 'Contacto');
    this.router.navigate(['/contact'], { queryParams: { tipo: 'phone' } });

  }

}
