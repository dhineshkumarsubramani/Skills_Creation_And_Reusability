import { Routes } from '@angular/router';
import { LoanApplicationComponent } from './loan-application/loan-application';
import { LoanReviewComponent } from './loan-review/loan-review';
import { LoanStatusComponent } from './loan-status/loan-status';

export const routes: Routes = [
  { path: '', redirectTo: '/status', pathMatch: 'full' },
  { path: 'application', component: LoanApplicationComponent },
  { path: 'review/:id', component: LoanReviewComponent },
  { path: 'status', component: LoanStatusComponent },
  { path: 'status/:id', component: LoanStatusComponent }
];
