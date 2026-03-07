import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DividerModule } from 'primeng/divider';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, DividerModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent implements OnInit {
  private portfolioService = inject(PortfolioService);
  experienceData: any[] = [];

  ngOnInit() {
    this.portfolioService.getExperienceData().subscribe(data => {
      this.experienceData = data;
    });
  }
}
