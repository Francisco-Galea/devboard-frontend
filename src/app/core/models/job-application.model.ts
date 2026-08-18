export interface JobApplication {
  id: string;
  companyName: string;
  position: string;
  jobUrl: string | null;
  notes: string | null;
  currentStatus: string;
  appliedAt: string;
  createdAt: string;
  updatedAt: string;
  contactId: string | null;
  contactFullName: string | null;
}

export interface JobApplicationDetail extends JobApplication {
  statusHistory: ApplicationStatus[];
  interviews: Interview[];
}

export interface ApplicationStatus {
  id: string;
  status: string;
  notes: string | null;
  changedAt: string;
}

export interface Interview {
  id: string;
  type: string;
  notes: string | null;
  scheduledAt: string;
}

export interface CreateJobApplicationRequest {
  companyName: string;
  position: string;
  jobUrl: string | null;
  notes: string | null;
  appliedAt: string;
  contactId: string | null;
}

export interface UpdateJobApplicationRequest extends CreateJobApplicationRequest {}

export interface ChangeStatusRequest {
  newStatus: string;
  notes: string | null;
}