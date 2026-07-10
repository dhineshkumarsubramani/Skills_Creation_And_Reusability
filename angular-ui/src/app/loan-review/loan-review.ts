import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { LoanService } from '../loan';
import { LoanApplication as LoanApplicationModel } from '../loan.models';

@Component({
  selector: 'app-loan-review',
  imports: [CommonModule, FormsModule],
  templateUrl: './loan-review.html',
  styleUrl: './loan-review.css',
})
export class LoanReviewComponent implements OnInit {
  loanApplication?: LoanApplicationModel;
  review = {
    reviewerName: '',
    decision: 'approve' as 'approve' | 'reject',
    comments: '',
    riskAssessment: 'medium' as 'low' | 'medium' | 'high'
  };
  riskLevels = ['low', 'medium', 'high'];
  submitted = false;

  constructor(
    private loanService: LoanService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const loanId = this.route.snapshot.paramMap.get('id');
    if (loanId) {
      this.loanApplication = this.loanService.getApplicationById(loanId);
      if (!this.loanApplication) {
        this.router.navigate(['/application']);
      } else {
        // Auto-calculate risk assessment
        this.review.riskAssessment = this.loanService.calculateRiskAssessment(this.loanApplication);
      }
    } else {
      this.router.navigate(['/application']);
    }
  }

  submitReview(): void {
    if (this.loanApplication && this.isFormValid()) {
      this.loanService.reviewLoan(this.loanApplication.id, this.review);
      this.submitted = true;
      
      setTimeout(() => {
        this.router.navigate(['/status', this.loanApplication!.id]);
      }, 2000);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.review.reviewerName &&
      this.review.decision &&
      this.review.comments &&
      this.review.riskAssessment
    );
  }

  goBack(): void {
    this.router.navigate(['/status', this.loanApplication?.id]);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'approved': return '#28a745';
      case 'rejected': return '#dc3545';
      case 'under_review': return '#ffc107';
      default: return '#6c757d';
    }
  }

  getCreditScoreClass(score: number): string {
    if (score >= 750) return 'excellent';
    if (score >= 700) return 'good';
    if (score >= 650) return 'fair';
    return 'poor';
  }
}
