import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AttendanceService } from '../../services/attendance.service';
import { EmployeeService } from '../../services/employee.service';
import { Attendance, Employee } from '../../models/models';

@Component({
    selector: 'app-attendance',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="page-header">
      <div>
        <h1 class="page-title">Pointage</h1>
        <p class="page-subtitle">Suivi des présences quotidiennes</p>
      </div>
      <div style="display:flex;gap:12px;align-items:center">
        <input type="date" class="form-control" style="width:180px" [(ngModel)]="filterDate" (change)="onFilterDate()">
        <button class="btn btn-primary" (click)="openForm()">+ Enregistrer</button>
      </div>
    </div>

    <div class="card">
      <table class="data-table" *ngIf="attendances.length > 0">
        <thead>
          <tr>
            <th>Employé</th>
            <th>Date</th>
            <th>Check-in</th>
            <th>Check-out</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let att of attendances">
            <td><strong>{{ att.employeeName }}</strong></td>
            <td>{{ att.date }}</td>
            <td>{{ att.checkIn || '—' }}</td>
            <td>{{ att.checkOut || '—' }}</td>
            <td>
              <span class="badge" [ngClass]="'badge-' + att.status.toLowerCase()">{{ att.status }}</span>
            </td>
            <td>
              <div class="actions">
                <button class="btn-icon edit" (click)="openForm(att)">✏️</button>
                <button class="btn-icon delete" (click)="deleteAtt(att.id!)">🗑️</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="empty-state" *ngIf="attendances.length === 0">
        <div class="empty-icon">⏰</div>
        <div class="empty-text">Aucun pointage enregistré</div>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal-backdrop" *ngIf="showModal" (click)="showModal = false">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2 class="modal-title">{{ editing ? 'Modifier' : 'Enregistrer' }} un pointage</h2>
          <button class="modal-close" (click)="showModal = false">✕</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Employé</label>
            <select class="form-control" [(ngModel)]="form.employeeId" [disabled]="editing">
              <option [ngValue]="0">— Sélectionner —</option>
              <option *ngFor="let e of employees" [ngValue]="e.id">{{ e.firstName }} {{ e.lastName }}</option>
            </select>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Date</label>
              <input class="form-control" type="date" [(ngModel)]="form.date">
            </div>
            <div class="form-group">
              <label class="form-label">Statut</label>
              <select class="form-control" [(ngModel)]="form.status">
                <option value="PRESENT">Présent</option>
                <option value="ABSENT">Absent</option>
                <option value="LATE">En retard</option>
              </select>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">Check-in</label>
              <input class="form-control" type="time" [(ngModel)]="form.checkIn">
            </div>
            <div class="form-group">
              <label class="form-label">Check-out</label>
              <input class="form-control" type="time" [(ngModel)]="form.checkOut">
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn" style="background:#e9ecef;color:#4a4a6a" (click)="showModal = false">Annuler</button>
          <button class="btn btn-primary" (click)="saveAtt()">{{ editing ? 'Mettre à jour' : 'Enregistrer' }}</button>
        </div>
      </div>
    </div>

    <div class="toast-container">
      <div class="toast" [ngClass]="toast.type" *ngFor="let toast of toasts">{{ toast.message }}</div>
    </div>
  `
})
export class AttendanceComponent implements OnInit {
    attendances: Attendance[] = [];
    employees: Employee[] = [];
    showModal = false;
    editing = false;
    filterDate = '';
    toasts: { message: string; type: string }[] = [];
    form: Attendance = this.emptyForm();

    constructor(private attService: AttendanceService, private empService: EmployeeService) { }

    ngOnInit() {
        this.load();
        this.empService.getAll().subscribe(e => this.employees = e);
    }

    load() { this.attService.getAll().subscribe(d => this.attendances = d); }

    onFilterDate() {
        if (this.filterDate) {
            this.attService.getByDate(this.filterDate).subscribe(d => this.attendances = d);
        } else {
            this.load();
        }
    }

    openForm(att?: Attendance) {
        this.editing = !!att;
        this.form = att ? { ...att } : this.emptyForm();
        this.showModal = true;
    }

    saveAtt() {
        if (this.editing && this.form.id) {
            this.attService.update(this.form.id, this.form).subscribe(() => {
                this.showToast('Pointage mis à jour', 'toast-success');
                this.load(); this.showModal = false;
            });
        } else {
            this.attService.create(this.form).subscribe(() => {
                this.showToast('Pointage enregistré', 'toast-success');
                this.load(); this.showModal = false;
            });
        }
    }

    deleteAtt(id: number) {
        if (confirm('Supprimer ce pointage ?')) {
            this.attService.delete(id).subscribe(() => {
                this.showToast('Pointage supprimé', 'toast-success');
                this.load();
            });
        }
    }

    emptyForm(): Attendance {
        return { employeeId: 0, date: new Date().toISOString().split('T')[0], checkIn: '', checkOut: '', status: 'PRESENT' };
    }

    showToast(message: string, type: string) {
        this.toasts.push({ message, type });
        setTimeout(() => this.toasts.shift(), 3000);
    }
}
