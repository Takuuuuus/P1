import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../services/project.service';
import { EmployeeService } from '../../services/employee.service';
import { Project, Employee } from '../../models/models';

@Component({
    selector: 'app-projects',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Projets</h1>
        <p class="page-subtitle">Suivi des projets et affectation des employés</p>
      </div>
      <button class="btn btn-primary" (click)="openForm()">+ Nouveau projet</button>
    </div>

    <div class="project-grid">
      <div class="card project-card" *ngFor="let p of projects">
        <div class="project-header">
          <span class="badge" [ngClass]="'badge-' + p.status.toLowerCase()">{{ statusLabel(p.status) }}</span>
          <div class="actions">
            <button class="btn-icon edit" (click)="openForm(p)">✏️</button>
            <button class="btn-icon delete" (click)="deleteProject(p.id!)">🗑️</button>
          </div>
        </div>
        <h3 class="project-name">{{ p.name }}</h3>
        <p class="project-desc">{{ p.description || 'Aucune description' }}</p>
        <div class="project-dates">
          <span>📅 {{ p.startDate || 'N/A' }} → {{ p.endDate || 'N/A' }}</span>
        </div>
        <div class="project-progress">
          <div class="progress-label">
            <span>Progression</span>
            <span>{{ p.progress }}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="p.progress"></div>
          </div>
        </div>
        <div class="project-team">
          <span class="team-label">👥 Équipe ({{ p.employeeNames?.length || 0 }})</span>
          <div class="team-members">
            <span class="team-member" *ngFor="let name of p.employeeNames">{{ name }}</span>
            <span *ngIf="!p.employeeNames?.length" style="color:#8e8ea0;font-size:13px">Aucun membre</span>
          </div>
        </div>
        <div class="project-assign">
          <select class="form-control" [(ngModel)]="assignEmployeeId" style="font-size:13px">
            <option [ngValue]="0">Affecter un employé...</option>
            <option *ngFor="let e of employees" [ngValue]="e.id">{{ e.firstName }} {{ e.lastName }}</option>
          </select>
          <button class="btn btn-success btn-sm" (click)="assignEmployee(p.id!)" style="white-space:nowrap">+ Affecter</button>
        </div>
      </div>
    </div>

    <div class="empty-state" *ngIf="projects.length === 0">
      <div class="empty-icon">📁</div>
      <div class="empty-text">Aucun projet</div>
    </div>

    <!-- Modal -->
    <div class="modal-backdrop" *ngIf="showModal" (click)="showModal = false">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2 class="modal-title">{{ editing ? 'Modifier' : 'Créer' }} un projet</h2>
          <button class="modal-close" (click)="showModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Nom du projet</label>
            <input class="form-control" [(ngModel)]="form.name" placeholder="Nom">
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <input class="form-control" [(ngModel)]="form.description" placeholder="Description">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Date de début</label>
              <input class="form-control" type="date" [(ngModel)]="form.startDate">
            </div>
            <div class="form-group">
              <label class="form-label">Date de fin</label>
              <input class="form-control" type="date" [(ngModel)]="form.endDate">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Statut</label>
              <select class="form-control" [(ngModel)]="form.status">
                <option value="ACTIVE">Actif</option>
                <option value="COMPLETED">Terminé</option>
                <option value="ON_HOLD">En pause</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Progression (%)</label>
              <input class="form-control" type="number" min="0" max="100" [(ngModel)]="form.progress">
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn" style="background:#e9ecef;color:#4a4a6a" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveProject()">{{ editing ? 'Mettre à jour' : 'Créer' }}</button>
        </div>
      </div>
    </div>

    <div class="toast-container">
      <div class="toast" [ngClass]="toast.type" *ngFor="let toast of toasts">{{ toast.message }}</div>
    </div>
  `,
    styles: [`
    .project-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: 20px;
    }
    .project-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    .project-name {
      font-size: 20px;
      font-weight: 700;
      color: #1a1a2e;
      margin-bottom: 6px;
    }
    .project-desc {
      font-size: 14px;
      color: #8e8ea0;
      margin-bottom: 14px;
      line-height: 1.4;
    }
    .project-dates {
      font-size: 13px;
      color: #6c6c80;
      margin-bottom: 16px;
    }
    .project-progress {
      margin-bottom: 16px;
    }
    .progress-label {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      font-weight: 600;
      color: #4a4a6a;
      margin-bottom: 6px;
    }
    .project-team {
      margin-bottom: 14px;
    }
    .team-label {
      font-size: 14px;
      font-weight: 600;
      color: #4a4a6a;
      display: block;
      margin-bottom: 8px;
    }
    .team-members {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .team-member {
      background: linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1));
      color: #667eea;
      padding: 4px 10px;
      border-radius: 16px;
      font-size: 12px;
      font-weight: 600;
    }
    .project-assign {
      display: flex;
      gap: 8px;
      align-items: center;
      padding-top: 14px;
      border-top: 1px solid #f0f2f5;
    }
  `]
})
export class ProjectsComponent implements OnInit {
    projects: Project[] = [];
    employees: Employee[] = [];
    showModal = false;
    editing = false;
    assignEmployeeId = 0;
    toasts: { message: string; type: string }[] = [];
    form: Project = this.emptyForm();

    constructor(private projectService: ProjectService, private empService: EmployeeService) { }

    ngOnInit() {
        this.load();
        this.empService.getAll().subscribe(e => this.employees = e);
    }

    load() { this.projectService.getAll().subscribe(d => this.projects = d); }

    openForm(p?: Project) {
        this.editing = !!p;
        this.form = p ? { ...p } : this.emptyForm();
        this.showModal = true;
    }

    saveProject() {
        if (this.editing && this.form.id) {
            this.projectService.update(this.form.id, this.form).subscribe(() => {
                this.showToast('Projet mis à jour', 'toast-success');
                this.load(); this.showModal = false;
            });
        } else {
            this.projectService.create(this.form).subscribe(() => {
                this.showToast('Projet créé', 'toast-success');
                this.load(); this.showModal = false;
            });
        }
    }

    deleteProject(id: number) {
        if (confirm('Supprimer ce projet ?')) {
            this.projectService.delete(id).subscribe(() => {
                this.showToast('Projet supprimé', 'toast-success');
                this.load();
            });
        }
    }

    assignEmployee(projectId: number) {
        if (this.assignEmployeeId && this.assignEmployeeId > 0) {
            this.projectService.assignEmployee(projectId, this.assignEmployeeId).subscribe(() => {
                this.showToast('Employé affecté au projet', 'toast-success');
                this.load();
                this.assignEmployeeId = 0;
            });
        }
    }

    statusLabel(s: string): string {
        return { ACTIVE: 'Actif', COMPLETED: 'Terminé', ON_HOLD: 'En pause' }[s] || s;
    }

    emptyForm(): Project {
        return { name: '', description: '', startDate: '', endDate: '', status: 'ACTIVE', progress: 0 };
    }

    showToast(message: string, type: string) {
        this.toasts.push({ message, type });
        setTimeout(() => this.toasts.shift(), 3000);
    }
}
