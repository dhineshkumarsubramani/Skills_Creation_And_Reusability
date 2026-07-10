import { useState } from 'react';
import { gql, useQuery } from '@apollo/client';

const TRANSACTIONS_QUERY = gql`
  query PaginatedTransactions($filter: TransactionFilterInput) {
    transactions(filter: $filter) {
      items {
        id
        type
        amount
        balanceAfter
        description
        relatedAccountId
        createdAt
        account {
          id
          accountNumber
        }
      }
      pageInfo {
        totalCount
        hasNextPage
        hasPreviousPage
      }
    }
  }
`;

const MY_ACCOUNTS_QUERY = gql`
  query MyAccountsForFilter {
    myAccounts {
      id
      accountNumber
    }
  }
`;

export default function Transactions() {
  const [limit] = useState(10);
  const [offset, setOffset] = useState(0);
  const [type, setType] = useState('');
  const [accountId, setAccountId] = useState('');

  const { data: accountsData } = useQuery(MY_ACCOUNTS_QUERY);
  const { data, loading, error } = useQuery(TRANSACTIONS_QUERY, {
    variables: {
      filter: {
        accountId: accountId || undefined,
        type: type || undefined,
        limit,
        offset,
        orderBy: 'desc',
      },
    },
  });

  const transactions = data?.transactions?.items || [];
  const pageInfo = data?.transactions?.pageInfo;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Transactions</h1>

        <div className="flex flex-wrap gap-3">
          <select
            value={accountId}
            onChange={(e) => {
              setAccountId(e.target.value);
              setOffset(0);
            }}
            className="rounded-md border-slate-300 text-sm shadow-sm focus:border-brand-500 focus:ring-brand-500"
          >
            <option value="">All accounts</option>
            {(accountsData?.myAccounts || []).map((a) => (
              <option key={a.id} value={a.id}>
                {a.accountNumber}
              </option>
            ))}
          </select>

          <select
            value={type}
            onChange={(e) => {
              setType(e.target.value);
              setOffset(0);
            }}
            className="rounded-md border-slate-300 text-sm shadow-sm focus:border-brand-500 focus:ring-brand-500"
          >
            <option value="">All types</option>
            <option value="DEPOSIT">Deposit</option>
            <option value="WITHDRAWAL">Withdrawal</option>
            <option value="TRANSFER">Transfer</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="flex h-48 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-200 border-t-brand-600" />
        </div>
      )}
      {error && <p className="text-red-600">{error.message}</p>}

      {!loading && !error && (
        <>
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">
                    Account
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">
                    Type
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">
                    Amount
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">
                    Balance After
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">
                    Description
                  </th>
                  <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td className="px-4 py-2 text-sm text-slate-900">
                      {tx.account.accountNumber}
                    </td>
                    <td className="px-4 py-2 text-sm">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          tx.type === 'DEPOSIT'
                            ? 'bg-green-50 text-green-700'
                            : tx.type === 'WITHDRAWAL'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {tx.type}
                      </span>
                    </td>
                    <td className="px-4 py-2 text-sm font-medium text-slate-900">${tx.amount}</td>
                    <td className="px-4 py-2 text-sm text-slate-500">${tx.balanceAfter}</td>
                    <td className="px-4 py-2 text-sm text-slate-500">
                      {tx.description || '-'}
                    </td>
                    <td className="px-4 py-2 text-sm text-slate-500">
                      {new Date(tx.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pageInfo && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Showing {offset + 1}-{Math.min(offset + limit, pageInfo.totalCount)} of{' '}
                {pageInfo.totalCount}
              </p>
              <div className="flex gap-2">
                <button
                  disabled={!pageInfo.hasPreviousPage}
                  onClick={() => setOffset((o) => Math.max(0, o - limit))}
                  className="btn-secondary disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  disabled={!pageInfo.hasNextPage}
                  onClick={() => setOffset((o) => o + limit)}
                  className="btn-secondary disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
