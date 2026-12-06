export interface ContactFormData {
  fullName: string;
  phone: string;
  farmLocation?: string;
  flockSize?: string;
  subject?: string;
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  phone?: string;
  message?: string;
}

export interface ContactSubmissionResult {
  success: boolean;
  message: string;
  referenceId?: string;
}
