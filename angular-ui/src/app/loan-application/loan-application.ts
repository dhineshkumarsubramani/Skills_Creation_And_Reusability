import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoanService } from '../loan';
import { LoanApplication as LoanApplicationModel } from '../loan.models';

@Component({
  selector: 'app-loan-application',
  imports: [CommonModule, FormsModule],
  templateUrl: './loan-application.html',
  styleUrl: './loan-application.css',
})
export class LoanApplicationComponent {
  application = {
    applicantName: '',
    applicantEmail: '',
    applicantPhone: '',
    loanAmount: 0,
    loanPurpose: '',
    income: 0,
    employmentStatus: '',
    creditScore: 0
  };

  employmentStatuses = ['employed', 'self-employed', 'unemployed', 'retired'];
  submitted = false;
  applicationId?: string;

  constructor(
    private loanService: LoanService,
    private router: Router
  ) {}

  submitApplication(): void {
    if (this.isFormValid()) {
      const submittedApplication = this.loanService.submitApplication(this.application);
      this.applicationId = submittedApplication.id;
      this.submitted = true;
      
      // Navigate to status page after 2 seconds
      setTimeout(() => {
        this.router.navigate(['/status', submittedApplication.id]);
      }, 2000);
    }
  }

  isFormValid(): boolean {
    return !!(
      this.application.applicantName &&
      this.application.applicantEmail &&
      this.application.applicantPhone &&
      this.application.loanAmount > 0 &&
      this.application.loanPurpose &&
      this.application.income > 0 &&
      this.application.employmentStatus &&
      this.application.creditScore >= 300 &&
      this.application.creditScore <= 850
    );
  }

  resetForm(): void {
    this.application = {
      applicantName: '',
      applicantEmail: '',
      applicantPhone: '',
      loanAmount: 0,
      loanPurpose: '',
      income: 0,
      employmentStatus: '',
      creditScore: 0
    };
    this.submitted = false;
    this.applicationId = undefined;
  }
}
