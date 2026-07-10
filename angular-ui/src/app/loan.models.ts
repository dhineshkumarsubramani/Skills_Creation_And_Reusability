export interface LoanApplication {
  id: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  loanAmount: number;
  loanPurpose: string;
  income: number;
  employmentStatus: string;
  creditScore: number;
  applicationDate: Date;
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
}

export interface LoanReview {
  loanId: string;
  reviewerName: string;
  reviewDate: Date;
  decision: 'approve' | 'reject';
  comments: string;
  riskAssessment: string;
}