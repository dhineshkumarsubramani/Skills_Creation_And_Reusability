import { useParams } from 'react-router-dom';
import { gql, useQuery } from '@apollo/client';
import TransactionList from '../components/TransactionList';

const ACCOUNT_QUERY = gql`
  query Account($id: ID!) {
    account(id: $id) {
      id
      accountNumber
      type
      balance
      currency
      createdAt
      user {
        firstName
        lastName
      }
      transactions(limit: 5, orderBy: "desc") {
        id
        type
        amount
        balanceAfter
        description
        relatedAccountId
        createdAt
      }
      transactionCount
    }
  }
`;

export default function AccountDetails() {
  const { id } = useParams();
  const { data, loading, error } = useQuery(ACCOUNT_QUERY, {
    variables: { id },
  });

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-600">{error.message}</p>;
  }

  const account = data?.account;

  if (!account) {
    return <p className="text-slate-500">Account not found.</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Account Details</h1>
        <p className="text-slate-500">{account.accountNumber}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card">
          <p className="text-sm font-medium text-slate-500">Balance</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            ${account.balance} {account.currency}
          </p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-slate-500">Type</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{account.type}</p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-slate-500">Transactions</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{account.transactionCount}</p>
        </div>
        <div className="card">
          <p className="text-sm font-medium text-slate-500">Opened</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {new Date(account.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Transaction History</h2>
        <TransactionList accountId={id} limit={10} />
      </div>
    </div>
  );
}
