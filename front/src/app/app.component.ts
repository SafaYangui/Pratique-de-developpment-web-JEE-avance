import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, ProductListComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'] // corrigé
})
export class AppComponent {
  title = 'ProductManagement';
}
