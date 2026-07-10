import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanService } from '../loan';
import { LoanApplication as LoanApplicationModel, LoanReview } from '../loan.models';

@Component({
  selector: 'app-loan-status',
  imports: [CommonModule],
  templateUrl: './loan-status.html',
  styleUrl: './loan-status.css',
})
export class LoanStatusComponent implements OnInit {
  loanApplication?: LoanApplicationModel;
  reviews: LoanReview[] = [];
  allApplications: LoanApplicationModel[] = [];

  constructor(
    private loanService: LoanService,
    private route: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit(): void {
    const loanId = this.route.snapshot.paramMap.get('id');
    if (loanId) {
      this.loanApplication = this.loanService.getApplicationById(loanId);
      this.reviews = this.loanService.getReviewsByLoanId(loanId);
      if (!this.loanApplication) {
        this.router.navigate(['/application']);
      }
    } else {
      // Show all applications if no specific ID provided
      this.allApplications = this.loanService.getApplications();
    }
  }

  goToReview(loanId: string): void {
    this.router.navigate(['/review', loanId]);
  }

  goToApplication(): void {
    this.router.navigate(['/application']);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'approved': return '#28a745';
      case 'rejected': return '#dc3545';
      case 'under_review': return '#ffc107';
      default: return '#6c757d';
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'approved': return '✓';
      case 'rejected': return '✗';
      case 'under_review': return '⏳';
      default: return '⏸';
    }
  }

  getCreditScoreClass(score: number): string {
    if (score >= 750) return 'excellent';
    if (score >= 700) return 'good';
    if (score >= 650) return 'fair';
    return 'poor';
  }

  getRiskClass(risk: string): string {
    switch (risk) {
      case 'low': return 'low-risk';
      case 'medium': return 'medium-risk';
      case 'high': return 'high-risk';
      default: return '';
    }
  }
}
