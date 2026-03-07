import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccordionModule } from 'primeng/accordion';
import { BadgeModule } from 'primeng/badge';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, AccordionModule, BadgeModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent implements OnInit {
  private portfolioService = inject(PortfolioService);
  skillsData: any[] = [];

  ngOnInit() {
    this.portfolioService.getSkillsData().subscribe(data => {
      this.skillsData = data;
    });
  }
}
