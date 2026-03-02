export interface Employee {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  salary: number;
  hireDate: string;
  status: string;
  departmentId?: number;
  departmentName?: string;
}

export interface Department {
  id?: number;
  name: string;
  description: string;
  employeeCount?: number;
}

export interface Attendance {
  id?: number;
  employeeId: number;
  employeeName?: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: string;
}

export interface LeaveRequest {
  id?: number;
  employeeId: number;
  employeeName?: string;
  startDate: string;
  endDate: string;
  type: string;
  reason: string;
  status: string;
}

export interface Project {
  id?: number;
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  status: string;
  progress: number;
  employeeIds?: number[];
  employeeNames?: string[];
}

export interface Stats {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  onLeaveEmployees: number;
  totalDepartments: number;
  totalProjects: number;
  activeProjects: number;
  pendingLeaves: number;
  todayAttendances: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
