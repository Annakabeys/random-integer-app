import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { BaseChartDirective } from 'ng2-charts'
import { RandomService } from './app.service'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class App {
  numbers: number[] = []
  pageSize = 10
  currentPage = 0

  constructor(private randomService: RandomService) {
    this.loadNumbers()
  }

  loadNumbers(): void {
    this.randomService.getNumbers(50, 0).subscribe((res: any) => {
      this.numbers = res.results.map((item: any) => item.value)
    })
  }

  generateNumber(): void {
    this.randomService.generateNumber().subscribe((res: any) => {
      alert(`Generated number: ${res.value}`)
      this.loadNumbers()
    })
  }

  get pageNumbers(): number[] {
    return this.numbers.slice(this.currentPage * this.pageSize, (this.currentPage + 1) * this.pageSize)
  }

  get last20(): number[] {
    return this.numbers.slice(0, 20)
  }

  nextPage(): void {
    if ((this.currentPage + 1) * this.pageSize < this.numbers.length) {
      this.currentPage++
    }
  }

  prevPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--
    }
  }

  get chartData() {
    return {
      labels: this.last20.map((_, i) => i + 1),
      datasets: [
        { data: this.last20, label: 'Random Integers' }
      ]
    }
  }
}
