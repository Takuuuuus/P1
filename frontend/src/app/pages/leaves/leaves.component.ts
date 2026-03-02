import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LeaveService } from '../../services/leave.service';
import { EmployeeService } from '../../services/employee.service';
import { LeaveRequest, Employee } from '../../models/models';

@Component({
    selector: 'app-leaves',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Gestion des Congés</h1>
        <p class="page-subtitle">Demandes de congés et approbations</p>
      </div>
      <button class="btn btn-primary" (click)="openForm()">+ Nouvelle demande</button>
    </div>

    <div class="card">
      <table class="data-table" *ngIf="leaves.length > 0">
        <thead>
          <tr>
            <th>Employé</th>
            <th>Type</th>
            <th>Début</th>
            <th>Fin</th>
            <th>Raison</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let leave of leaves">
            <td><strong>{{ leave.employeeName }}</strong></td>
            <td>
              <span class="badge" [ngClass]="{
                'badge-active': leave.type === 'ANNUAL',
                'badge-pending': leave.type === 'SICK',
                'badge-on_hold': leave.type === 'PERSONAL'
              }">{{ typeLabel(leave.type) }}</span>
            </td>
            <td>{{ leave.startDate }}</td>
            <td>{{ leave.endDate }}</td>
            <td>{{ leave.reason || '—' }}</td>
            <td>
              <span class="badge" [ngClass]="'badge-' + leave.status.toLowerCase()">{{ statusLabel(leave.status) }}</span>
            </td>
            <td>
              <div class="actions">
                <button *ngIf="leave.status === 'PENDING'" class="btn btn-success btn-sm" (click)="approve(leave.id!)">✓ Approuver</button>
                <button *ngIf="leave.status === 'PENDING'" class="btn btn-danger btn-sm" (click)="reject(leave.id!)">✕ Rejeter</button>
                <button class="btn-icon delete" (click)="deleteLeave(leave.id!)">🗑️</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="empty-state" *ngIf="leaves.length === 0">
        <div class="empty-icon">🏖️</div>
        <div class="empty-text">Aucune demande de congé</div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-backdrop" *ngIf="showModal" (click)="showModal = false">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2 class="modal-title">Nouvelle demande de congé</h2>
          <button class="modal-close" (click)="showModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Employé</label>
            <select class="form-control" [(ngModel)]="form.employeeId">
              <option [ngValue]="0">— Sélectionner —</option>
              <option *ngFor="let e of employees" [ngValue]="e.id">{{ e.firstName }} {{ e.lastName }}</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Type de congé</label>
            <select class="form-control" [(ngModel)]="form.type">
              <option value="ANNUAL">Annuel</option>
              <option value="SICK">Maladie</option>
              <option value="PERSONAL">Personnel</option>
            </select>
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
          <div class="form-group">
            <label class="form-label">Raison</label>
            <input class="form-control" [(ngModel)]="form.reason" placeholder="Motif du congé">
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn" style="background:#e9ecef;color:#4a4a6a" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveLeave()">Soumettre</button>
        </div>
      </div>
    </div>

    <div class="toast-container">
      <div class="toast" [ngClass]="toast.type" *ngFor="let toast of toasts">{{ toast.message }}</div>
    </div>
  `
})
export class LeavesComponent implements OnInit {
    leaves: LeaveRequest[] = [];
    employees: Employee[] = [];
    showModal = false;
    toasts: { message: string; type: string }[] = [];
    form: LeaveRequest = this.emptyForm();

    constructor(private leaveService: LeaveService, private empService: EmployeeService) { }

    ngOnInit() {
        this.load();
        this.empService.getAll().subscribe(e => this.employees = e);
    }

    load() { this.leaveService.getAll().subscribe(d => this.leaves = d); }

    openForm() {
        this.form = this.emptyForm();
        this.showModal = true;
    }

    saveLeave() {
        this.leaveService.create(this.form).subscribe(() => {
            this.showToast('Demande soumise', 'toast-success');
            this.load(); this.showModal = false;
        });
    }

    approve(id: number) {
        this.leaveService.approve(id).subscribe(() => {
            this.showToast('Congé approuvé', 'toast-success');
            this.load();
        });
    }

    reject(id: number) {
        this.leaveService.reject(id).subscribe(() => {
            this.showToast('Congé rejeté', 'toast-error');
            this.load();
        });
    }

    deleteLeave(id: number) {
        if (confirm('Supprimer cette demande ?')) {
            this.leaveService.delete(id).subscribe(() => {
                this.showToast('Demande supprimée', 'toast-success');
                this.load();
            });
        }
    }

    typeLabel(t: string): string {
        return { ANNUAL: 'Annuel', SICK: 'Maladie', PERSONAL: 'Personnel' }[t] || t;
    }

    statusLabel(s: string): string {
        return { PENDING: 'En attente', APPROVED: 'Approuvé', REJECTED: 'Rejeté' }[s] || s;
    }

    emptyForm(): LeaveRequest {
        return { employeeId: 0, startDate: '', endDate: '', type: 'ANNUAL', reason: '', status: 'PENDING' };
    }

    showToast(message: string, type: string) {
        this.toasts.push({ message, type });
        setTimeout(() => this.toasts.shift(), 3000);
    }
}
