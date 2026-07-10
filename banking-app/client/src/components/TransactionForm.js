import { useState } from 'react';
import { useMutation, gql } from '@apollo/client';

const DEPOSIT_MUTATION = gql`
  mutation Deposit($input: TransactionInput!) {
    deposit(input: $input) {
      id
      amount
      balanceAfter
      type
      createdAt
    }
  }
`;

const WITHDRAW_MUTATION = gql`
  mutation Withdraw($input: TransactionInput!) {
    withdraw(input: $input) {
      id
      amount
      balanceAfter
      type
      createdAt
    }
  }
`;

const TRANSFER_MUTATION = gql`
  mutation Transfer($input: TransferInput!) {
    transfer(input: $input) {
      id
      amount
      balanceAfter
      type
      createdAt
    }
  }
`;

export default function TransactionForm({ accounts, onSuccess }) {
  const [mode, setMode] = useState('deposit');
  const [accountId, setAccountId] = useState('');
  const [toAccountId, setToAccountId] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const [deposit, { loading: depositLoading }] = useMutation(DEPOSIT_MUTATION);
  const [withdraw, { loading: withdrawLoading }] = useMutation(WITHDRAW_MUTATION);
  const [transfer, { loading: transferLoading }] = useMutation(TRANSFER_MUTATION);

  const loading = depositLoading || withdrawLoading || transferLoading;

  const reset = () => {
    setAmount('');
    setDescription('');
    setToAccountId('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (mode === 'deposit') {
        await deposit({
          variables: { input: { accountId, amount, description } },
        });
      } else if (mode === 'withdraw') {
        await withdraw({
          variables: { input: { accountId, amount, description } },
        });
      } else {
        await transfer({
          variables: {
            input: { fromAccountId: accountId, toAccountId, amount, description },
          },
        });
      }
      reset();
      onSuccess?.();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-slate-900">New Transaction</h2>

      <div className="mt-4 flex gap-2">
        {['deposit', 'withdraw', 'transfer'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              reset();
            }}
            className={`rounded-md px-3 py-1.5 text-sm font-medium capitalize ${
              mode === m
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">
            {mode === 'transfer' ? 'From Account' : 'Account'}
          </label>
          <select
            required
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
          >
            <option value="">Select account</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.accountNumber} — ${a.balance}
              </option>
            ))}
          </select>
        </div>

        {mode === 'transfer' && (
          <div>
            <label className="block text-sm font-medium text-slate-700">To Account ID</label>
            <input
              required
              type="text"
              value={toAccountId}
              onChange={(e) => setToAccountId(e.target.value)}
              placeholder="Destination account ID"
              className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700">Amount</label>
          <input
            required
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-brand-500 focus:ring-brand-500 sm:text-sm"
          />
        </div>

        {error && (
          <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Processing...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
