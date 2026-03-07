import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit {
  private portfolioService = inject(PortfolioService);
  heroData: any;

  ngOnInit() {
    this.portfolioService.getHeroData().subscribe({
      next: (data) => this.heroData = data,
      error: (err) => console.error('Error fetching hero data', err)
    });
  }
}
