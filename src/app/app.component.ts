import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'site-maintenance';
  counter = 0;
  ngOnInit(): void {
    if (!localStorage.getItem('counter')) {
      if (this.counter == 0) {
        this.counter++;
        localStorage.setItem("counter", this.counter?.toString())
        window.location.reload()
      }
    }
  }
}
