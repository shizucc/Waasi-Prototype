export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  phone: string;
  market: string;
  service: string;
  message: string;
  timestamp: string;
}

export class ContactRepository {
  private submissionsKey = 'waasi_contact_submissions';

  public saveSubmission(submission: Omit<ContactSubmission, 'id' | 'timestamp'>): ContactSubmission {
    const ticketId = `WAASI-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const fullSubmission: ContactSubmission = {
      ...submission,
      id: ticketId,
      timestamp: new Date().toISOString()
    };

    // Store in localStorage for persistence across refreshes
    try {
      const existing = this.getSubmissions();
      existing.push(fullSubmission);
      localStorage.setItem(this.submissionsKey, JSON.stringify(existing));
    } catch (e) {
      console.warn('LocalStorage not available for saving submissions:', e);
    }

    return fullSubmission;
  }

  public getSubmissions(): ContactSubmission[] {
    try {
      const data = localStorage.getItem(this.submissionsKey);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.warn('LocalStorage not available for reading submissions:', e);
      return [];
    }
  }
}

export const contactRepository = new ContactRepository();
