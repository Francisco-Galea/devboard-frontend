export interface Contact {
  id: string;
  fullName: string;
  company: string | null;
  role: string | null;
  email: string | null;
  linkedInUrl: string | null;
  notes: string | null;
  createdAt: string;
}

export interface CreateContactRequest {
  fullName: string;
  company: string | null;
  role: string | null;
  email: string | null;
  linkedInUrl: string | null;
  notes: string | null;
}

export interface UpdateContactRequest extends CreateContactRequest {}