import { Component, computed, inject, signal } from '@angular/core';
import { PeriodicService } from '../shared/periodic-service';

@Component({
  imports: [],
  selector: 'app-periodic-component',
  styleUrl: './periodic-component.css',
  templateUrl: './periodic-component.html',
})
export class PeriodicComponent {
  periodicService = inject(PeriodicService)

  periodicList = signal<any[]>([])

  ngOnInit() {
    this.periodicService.findAll().subscribe({
      next: (res) => {
        console.log(res)
        this.periodicList.set(res)
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  szurGazAllapotuElemek = computed(() => {
    return this.periodicList().filter(element => element.allapot ==='Gáz')
  })
}
