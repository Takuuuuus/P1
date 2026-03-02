import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { DepartmentService } from '../../services/department.service';
import { Employee, Department } from '../../models/models';

@Component({
    selector: 'app-employees',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Employés</h1>
        <p class="page-subtitle">Gérer les employés de l'entreprise</p>
      </div>
      <div style="display:flex;gap:12px;align-items:center">
        <div class="search-box">
          <input type="text" placeholder="Rechercher..." [(ngModel)]="searchQuery" (input)="onSearch()">
        </div>
        <button class="btn btn-primary" (click)="openForm()">+ Ajouter</button>
      </div>
    </div>

    <div class="card">
      <table class="data-table" *ngIf="employees.length > 0">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Téléphone</th>
            <th>Poste</th>
            <th>Département</th>
            <th>Salaire</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let emp of employees">
            <td><strong>{{ emp.firstName }} {{ emp.lastName }}</strong></td>
            <td>{{ emp.email }}</td>
            <td>{{ emp.phone }}</td>
            <td>{{ emp.position }}</td>
            <td>{{ emp.departmentName || '—' }}</td>
            <td>{{ emp.salary | number:'1.0-0' }} DH</td>
            <td>
              <span class="badge" [ngClass]="'badge-' + emp.status.toLowerCase()">
                {{ emp.status }}
              </span>
            </td>
            <td>
              <div class="actions">
                <button class="btn-icon edit" (click)="openForm(emp)">✏️</button>
                <button class="btn-icon delete" (click)="deleteEmployee(emp.id!)">🗑️</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="empty-state" *ngIf="employees.length === 0">
        <div class="empty-icon">👤</div>
        <div class="empty-text">Aucun employé trouvé</div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-backdrop" *ngIf="showModal" (click)="showModal = false">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2 class="modal-title">{{ editing ? 'Modifier' : 'Ajouter' }} un employé</h2>
          <button class="modal-close" (click)="showModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Prénom</label>
              <input class="form-control" [(ngModel)]="form.firstName" placeholder="Prénom">
            </div>
            <div class="form-group">
              <label class="form-label">Nom</label>
              <input class="form-control" [(ngModel)]="form.lastName" placeholder="Nom">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Email</label>
              <input class="form-control" type="email" [(ngModel)]="form.email" placeholder="email@example.com">
            </div>
            <div class="form-group">
              <label class="form-label">Téléphone</label>
              <input class="form-control" [(ngModel)]="form.phone" placeholder="06XXXXXXXX">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Poste</label>
              <input class="form-control" [(ngModel)]="form.position" placeholder="Poste">
            </div>
            <div class="form-group">
              <label class="form-label">Salaire</label>
              <input class="form-control" type="number" [(ngModel)]="form.salary" placeholder="0">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Date d'embauche</label>
              <input class="form-control" type="date" [(ngModel)]="form.hireDate">
            </div>
            <div class="form-group">
              <label class="form-label">Statut</label>
              <select class="form-control" [(ngModel)]="form.status">
                <option value="ACTIVE">Actif</option>
                <option value="INACTIVE">Inactif</option>
                <option value="ON_LEAVE">En congé</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Département</label>
            <select class="form-control" [(ngModel)]="form.departmentId">
              <option [ngValue]="null">— Aucun —</option>
              <option *ngFor="let d of departments" [ngValue]="d.id">{{ d.name }}</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn" style="background:#e9ecef;color:#4a4a6a" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveEmployee()">{{ editing ? 'Mettre à jour' : 'Créer' }}</button>
        </div>
      </div>
    </div>

    <!-- Toast -->
    <div class="toast-container">
      <div class="toast" [ngClass]="toast.type" *ngFor="let toast of toasts">{{ toast.message }}</div>
    </div>
  `
})
export class EmployeesComponent implements OnInit {
    employees: Employee[] = [];
    departments: Department[] = [];
    showModal = false;
    editing = false;
    searchQuery = '';
    toasts: { message: string; type: string }[] = [];
    form: Employee = this.emptyForm();

    constructor(private empService: EmployeeService, private deptService: DepartmentService) { }

    ngOnInit() {
        this.load();
        this.deptService.getAll().subscribe(d => this.departments = d);
    }

    load() {
        this.empService.getAll().subscribe(data => this.employees = data);
    }

    onSearch() {
        if (this.searchQuery.trim()) {
            this.empService.search(this.searchQuery).subscribe(data => this.employees = data);
        } else {
            this.load();
        }
    }

    openForm(emp?: Employee) {
        this.editing = !!emp;
        this.form = emp ? { ...emp } : this.emptyForm();
        this.showModal = true;
    }

    saveEmployee() {
        if (this.editing && this.form.id) {
            this.empService.update(this.form.id, this.form).subscribe(() => {
                this.showToast('Employé mis à jour avec succès', 'toast-success');
                this.load();
                this.showModal = false;
            });
        } else {
            this.empService.create(this.form).subscribe(() => {
                this.showToast('Employé créé avec succès', 'toast-success');
                this.load();
                this.showModal = false;
            });
        }
    }

    deleteEmployee(id: number) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
            this.empService.delete(id).subscribe(() => {
                this.showToast('Employé supprimé', 'toast-success');
                this.load();
            });
        }
    }

    emptyForm(): Employee {
        return {
            firstName: '', lastName: '', email: '', phone: '', position: '',
            salary: 0, hireDate: '', status: 'ACTIVE', departmentId: undefined
        };
    }

    showToast(message: string, type: string) {
        this.toasts.push({ message, type });
        setTimeout(() => this.toasts.shift(), 3000);
    }
}
