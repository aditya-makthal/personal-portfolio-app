import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, CardModule, TagModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  private portfolioService = inject(PortfolioService);
  projectsData: any[] = [];

  ngOnInit() {
    this.portfolioService.getProjectsData().subscribe(data => {
      this.projectsData = data;
    });
  }
}
