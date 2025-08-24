import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';   // ✅ Import here

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, FormsModule], // ✅ Add FormsModule
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
}
