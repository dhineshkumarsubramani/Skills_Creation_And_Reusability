import { useState } from 'react';
import { gql, useQuery, useMutation } from '@apollo/client';
import { useAuth } from '../context/AuthContext';
import AccountCard from '../components/AccountCard';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import { PlusIcon } from '@heroicons/react/24/outline';

const MY_ACCOUNTS_QUERY = gql`
  query MyAccounts {
    me {
      id
      firstName
      lastName
    }
    myAccounts {
      id
      accountNumber
      type
      balance
      currency
    }
  }
`;

const CREATE_ACCOUNT_MUTATION = gql`
  mutation CreateAccount($input: CreateAccountInput!) {
    createAccount(input: $input) {
      id
      accountNumber
      type
      balance
      currency
    }
  }
`;

export default function Dashboard() {
  const { user } = useAuth();
  const [accountType, setAccountType] = useState('CHECKING');
  const { data, loading, error, refetch } = useQuery(MY_ACCOUNTS_QUERY);
  const [createAccount, { loading: creating }] = useMutation(CREATE_ACCOUNT_MUTATION);

  const accounts = data?.myAccounts || [];

  const handleCreateAccount = async () => {
    await createAccount({ variables: { input: { type: accountType } } });
    refetch();
  };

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

  const totalBalance = accounts.reduce((sum, a) => sum + Number(a.balance), 0);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Welcome, {user?.firstName || 'Guest'}
        </h1>
        <p className="text-slate-500">Here is your financial overview.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card sm:col-span-2 lg:col-span-2">
          <p className="text-sm font-medium text-slate-500">Total Balance</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">${totalBalance.toFixed(2)}</p>
        </div>

        <div className="card">
          <p className="text-sm font-medium text-slate-500">Accounts</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{accounts.length}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Your Accounts</h2>
            <div className="flex items-center gap-2">
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value)}
                className="rounded-md border-slate-300 text-sm shadow-sm focus:border-brand-500 focus:ring-brand-500"
              >
                <option value="CHECKING">Checking</option>
                <option value="SAVINGS">Savings</option>
              </select>
              <button
                onClick={handleCreateAccount}
                disabled={creating}
                className="btn-secondary inline-flex items-center gap-1"
              >
                <PlusIcon className="h-4 w-4" />
                {creating ? 'Creating...' : 'New'}
              </button>
            </div>
          </div>

          {accounts.length === 0 ? (
            <p className="text-slate-500">No accounts yet. Create your first account above.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {accounts.map((account) => (
                <AccountCard key={account.id} account={account} />
              ))}
            </div>
          )}
        </div>

        <div>
          <TransactionForm accounts={accounts} onSuccess={refetch} />
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Recent Transactions</h2>
        <TransactionList limit={5} />
      </div>
    </div>
  );
}
