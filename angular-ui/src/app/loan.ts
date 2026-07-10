import { Injectable } from '@angular/core';
import { LoanApplication, LoanReview } from './loan.models';

@Injectable({
  providedIn: 'root'
})
export class LoanService {
  private applications: LoanApplication[] = [];
  private reviews: LoanReview[] = [];

  constructor() {}

  submitApplication(application: Omit<LoanApplication, 'id' | 'applicationDate' | 'status'>): LoanApplication {
    const newApplication: LoanApplication = {
      ...application,
      id: this.generateId(),
      applicationDate: new Date(),
      status: 'pending'
    };
    this.applications.push(newApplication);
    return newApplication;
  }

  getApplications(): LoanApplication[] {
    return [...this.applications];
  }

  getApplicationById(id: string): LoanApplication | undefined {
    return this.applications.find(app => app.id === id);
  }

  reviewLoan(loanId: string, review: Omit<LoanReview, 'loanId' | 'reviewDate'>): void {
    const application = this.getApplicationById(loanId);
    if (application) {
      application.status = 'under_review';
      
      const newReview: LoanReview = {
        ...review,
        loanId,
        reviewDate: new Date()
      };
      this.reviews.push(newReview);

      // Auto-approve or reject based on credit score and risk assessment
      if (application.creditScore >= 700 && review.riskAssessment === 'low') {
        application.status = 'approved';
      } else if (application.creditScore < 600 || review.riskAssessment === 'high') {
        application.status = 'rejected';
      }
    }
  }

  getReviews(): LoanReview[] {
    return [...this.reviews];
  }

  getReviewsByLoanId(loanId: string): LoanReview[] {
    return this.reviews.filter(review => review.loanId === loanId);
  }

  private generateId(): string {
    return 'LOAN-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  calculateRiskAssessment(application: LoanApplication): 'low' | 'medium' | 'high' {
    const debtToIncomeRatio = application.loanAmount / application.income;
    
    if (application.creditScore >= 750 && debtToIncomeRatio < 3) {
      return 'low';
    } else if (application.creditScore >= 650 && debtToIncomeRatio < 5) {
      return 'medium';
    } else {
      return 'high';
    }
  }
}
