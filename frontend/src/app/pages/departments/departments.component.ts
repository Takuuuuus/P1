import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/models';

@Component({
    selector: 'app-departments',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Départements</h1>
        <p class="page-subtitle">Gérer la structure organisationnelle</p>
      </div>
      <button class="btn btn-primary" (click)="openForm()">+ Ajouter</button>
    </div>

    <div class="dept-grid">
      <div class="card dept-card" *ngFor="let dept of departments">
        <div class="dept-header">
          <span class="dept-icon">🏢</span>
          <div class="actions">
            <button class="btn-icon edit" (click)="openForm(dept)">✏️</button>
            <button class="btn-icon delete" (click)="deleteDept(dept.id!)">🗑️</button>
          </div>
        </div>
        <h3 class="dept-name">{{ dept.name }}</h3>
        <p class="dept-desc">{{ dept.description || 'Aucune description' }}</p>
        <div class="dept-footer">
          <span class="dept-count">👤 {{ dept.employeeCount }} employé(s)</span>
        </div>
      </div>
    </div>

    <div class="empty-state" *ngIf="departments.length === 0">
      <div class="empty-icon">🏢</div>
      <div class="empty-text">Aucun département</div>
    </div>

    <!-- Modal -->
    <div class="modal-backdrop" *ngIf="showModal" (click)="showModal = false">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2 class="modal-title">{{ editing ? 'Modifier' : 'Ajouter' }} un département</h2>
          <button class="modal-close" (click)="showModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Nom</label>
            <input class="form-control" [(ngModel)]="form.name" placeholder="Nom du département">
          </div>
          <div class="form-group">
            <label class="form-label">Description</label>
            <input class="form-control" [(ngModel)]="form.description" placeholder="Description">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn" style="background:#e9ecef;color:#4a4a6a" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveDept()">{{ editing ? 'Mettre à jour' : 'Créer' }}</button>
        </div>
      </div>
    </div>

    <div class="toast-container">
      <div class="toast" [ngClass]="toast.type" *ngFor="let toast of toasts">{{ toast.message }}</div>
    </div>
  `,
    styles: [`
    .dept-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 20px;
    }
    .dept-card {
      position: relative;
    }
    .dept-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
    }
    .dept-icon {
      font-size: 36px;
    }
    .dept-name {
      font-size: 20px;
      font-weight: 700;
      margin-bottom: 6px;
      color: #1a1a2e;
    }
    .dept-desc {
      font-size: 14px;
      color: #8e8ea0;
      margin-bottom: 16px;
      line-height: 1.5;
    }
    .dept-footer {
      padding-top: 14px;
      border-top: 1px solid #f0f2f5;
    }
    .dept-count {
      font-size: 14px;
      font-weight: 600;
      color: #667eea;
    }
  `]
})
export class DepartmentsComponent implements OnInit {
    departments: Department[] = [];
    showModal = false;
    editing = false;
    toasts: { message: string; type: string }[] = [];
    form: Department = { name: '', description: '' };

    constructor(private deptService: DepartmentService) { }

    ngOnInit() { this.load(); }

    load() { this.deptService.getAll().subscribe(d => this.departments = d); }

    openForm(dept?: Department) {
        this.editing = !!dept;
        this.form = dept ? { ...dept } : { name: '', description: '' };
        this.showModal = true;
    }

    saveDept() {
        if (this.editing && this.form.id) {
            this.deptService.update(this.form.id, this.form).subscribe(() => {
                this.showToast('Département mis à jour', 'toast-success');
                this.load(); this.showModal = false;
            });
        } else {
            this.deptService.create(this.form).subscribe(() => {
                this.showToast('Département créé', 'toast-success');
                this.load(); this.showModal = false;
            });
        }
    }

    deleteDept(id: number) {
        if (confirm('Supprimer ce département ?')) {
            this.deptService.delete(id).subscribe(() => {
                this.showToast('Département supprimé', 'toast-success');
                this.load();
            });
        }
    }

    showToast(message: string, type: string) {
        this.toasts.push({ message, type });
        setTimeout(() => this.toasts.shift(), 3000);
    }
}
