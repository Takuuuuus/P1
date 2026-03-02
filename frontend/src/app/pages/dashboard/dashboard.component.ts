import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatsService } from '../../services/stats.service';
import { Stats } from '../../models/models';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">Vue d'ensemble de la gestion du personnel</p>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card purple">
        <div class="stat-icon">👥</div>
        <div class="stat-value">{{ stats.totalEmployees }}</div>
        <div class="stat-label">Total Employés</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">✅</div>
        <div class="stat-value">{{ stats.activeEmployees }}</div>
        <div class="stat-label">Employés Actifs</div>
      </div>
      <div class="stat-card red">
        <div class="stat-icon">⛔</div>
        <div class="stat-value">{{ stats.inactiveEmployees }}</div>
        <div class="stat-label">Employés Inactifs</div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon">🏖️</div>
        <div class="stat-value">{{ stats.onLeaveEmployees }}</div>
        <div class="stat-label">En Congé</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-icon">🏢</div>
        <div class="stat-value">{{ stats.totalDepartments }}</div>
        <div class="stat-label">Départements</div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon">📁</div>
        <div class="stat-value">{{ stats.activeProjects }}</div>
        <div class="stat-label">Projets Actifs</div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon">📋</div>
        <div class="stat-value">{{ stats.pendingLeaves }}</div>
        <div class="stat-label">Congés en Attente</div>
      </div>
      <div class="stat-card green">
        <div class="stat-icon">⏰</div>
        <div class="stat-value">{{ stats.todayAttendances }}</div>
        <div class="stat-label">Présences Aujourd'hui</div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="card info-card">
        <h3>🎯 Bienvenue</h3>
        <p>Utilisez les modules dans la barre latérale pour gérer votre personnel, les départements, le pointage, les congés et les projets.</p>
        <ul>
          <li><strong>Employés</strong> — Ajouter, modifier et suivre vos collaborateurs</li>
          <li><strong>Départements</strong> — Organiser votre structure</li>
          <li><strong>Pointage</strong> — Suivi des présences quotidiennes</li>
          <li><strong>Congés</strong> — Gestion des demandes de congés</li>
          <li><strong>Projets</strong> — Suivre l'avancement des projets</li>
        </ul>
      </div>
    </div>
  `,
    styles: [`
    .dashboard-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    .info-card {
      background: linear-gradient(135deg, rgba(102,126,234,0.06), rgba(118,75,162,0.06));
    }
    .info-card h3 {
      font-size: 18px;
      margin-bottom: 12px;
      color: #1a1a2e;
    }
    .info-card p {
      color: #6c6c80;
      line-height: 1.6;
      margin-bottom: 16px;
    }
    .info-card ul {
      list-style: none;
      padding: 0;
    }
    .info-card li {
      padding: 8px 0;
      color: #4a4a6a;
      border-bottom: 1px solid rgba(0,0,0,0.04);
    }
    .info-card li:last-child {
      border-bottom: none;
    }
  `]
})
export class DashboardComponent implements OnInit {
    stats: Stats = {
        totalEmployees: 0, activeEmployees: 0, inactiveEmployees: 0,
        onLeaveEmployees: 0, totalDepartments: 0, totalProjects: 0,
        activeProjects: 0, pendingLeaves: 0, todayAttendances: 0
    };

    constructor(private statsService: StatsService) { }

    ngOnInit() {
        this.statsService.getStats().subscribe(data => this.stats = data);
    }
}
