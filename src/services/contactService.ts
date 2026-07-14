import { contactRepository, ContactSubmission } from '../repositories/contactRepository';

export class ContactService {
  public validateEmail(email: string): boolean {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  public validatePhone(phone: string): boolean {
    // Basic verification for phone length if present
    if (!phone) return true;
    return phone.replace(/[^0-9+]/g, '').length >= 7;
  }

  public registerInquiry(data: {
    name: string;
    email: string;
    company: string;
    phone: string;
    market: string;
    service: string;
    message: string;
  }): Promise<ContactSubmission> {
    return new Promise((resolve, reject) => {
      // Simulate API latency
      setTimeout(() => {
        if (!data.name || !data.email || !data.company || !data.message) {
          reject(new Error('Please fill in all required corporate fields.'));
          return;
        }

        if (!this.validateEmail(data.email)) {
          reject(new Error('Please supply a valid corporate email.'));
          return;
        }

        try {
          const result = contactRepository.saveSubmission(data);
          resolve(result);
        } catch (error) {
          reject(new Error('Failed to cache submission. Please contact support.'));
        }
      }, 1200);
    });
  }

  public getInquiryByTicket(ticketId: string): ContactSubmission | undefined {
    return contactRepository.getSubmissions().find(s => s.id === ticketId);
  }
}

export const contactService = new ContactService();
