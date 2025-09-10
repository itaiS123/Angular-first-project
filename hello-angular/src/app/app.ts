import { Component, signal } from '@angular/core';

// can be deleted ?
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  // here also ?
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // User details
  protected readonly firstName = signal('itai');
  protected readonly lastName = signal('shur');
  protected readonly email = signal('itaishur@gmail.com');
  protected readonly age = signal(19);

  // Counter functionality
  protected readonly counter = signal(3);

  // Methods for counter operations
  protected increment(): void {
    this.counter.set(this.counter() + 1);
  }

  protected decrement(): void {
    this.counter.set(this.counter() - 1);
  }

  protected reset(): void {
    this.counter.set(0);
  }
}
