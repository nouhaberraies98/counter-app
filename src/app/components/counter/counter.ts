import { CounterService } from './../../services/counter-service';
import { faAngular } from '@fortawesome/free-brands-svg-icons';
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-counter',
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './counter.html',
  styleUrls: ['./counter.scss'] // <-- attention ici, ce n'était pas styleUrl
})
export class Counter {
  faAngular = faAngular;

  constructor(private counterService: CounterService) {}

  get count(): number {
    return this.counterService.getCount();
  }

  // Méthodes normales
  increment(): void {
    this.counterService.increment();
  }

  decrement(): void {
    this.counterService.decrement();
  }

  reset(): void {
    this.counterService.reset();
  }
}
