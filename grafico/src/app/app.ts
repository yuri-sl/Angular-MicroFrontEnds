import { Component, OnInit, signal } from '@angular/core';
import Chart, {} from 'chart.js/auto'

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit{
  protected readonly title = signal('grafico');

  ngOnInit(): void {
    const dados = [
      {categoria: 'Eletronicos',
        valor:40
      },
        {categoria: 'Roupas',
        valor:20
      },
      {categoria: 'Ferramentas',
        valor:16
      },
      {categoria: 'Acessórios',
        valor:10
      }
    ]
    // o map pega os valores de um array e joga para outro array
    const labels = dados.map(v => v.categoria);
    const valores = dados.map(v => v.valor);
    new Chart('barChart', {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [
          {
            label: 'Categorias mais vendidas',
            data: valores,
            backgroundColor: 'rgba(31,82,146,0.6)'
          }
        ]
      },
      options: {
        responsive:true,
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });
  }
}
