import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.css'
})
export class OrderFormComponent {
  private router = inject(Router);

  submitOrder() {
    alert('Commande envoyée avec succès !');
    this.router.navigate(['/client/dashboard']);
  }
}
