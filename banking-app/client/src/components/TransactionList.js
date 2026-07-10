import { gql, useQuery } from '@apollo/client';

const TRANSACTIONS_QUERY = gql`
  query GetTransactions($filter: TransactionFilterInput) {
    transactions(filter: $filter) {
      items {
        id
        type
        amount
        balanceAfter
        description
        relatedAccountId
        createdAt
      }
      pageInfo {
        totalCount
        hasNextPage
        hasPreviousPage
      }
    }
  }
`;

export default function TransactionList({ accountId, limit = 10 }) {
  const { data, loading, error } = useQuery(TRANSACTIONS_QUERY, {
    variables: {
      filter: { accountId, limit, offset: 0, orderBy: 'desc' },
    },
  });

  if (loading) {
    return <p className="text-sm text-slate-500">Loading transactions...</p>;
  }
  if (error) {
    return <p className="text-sm text-red-600">{error.message}</p>;
  }

  const transactions = data?.transactions?.items || [];

  if (transactions.length === 0) {
    return <p className="text-sm text-slate-500">No transactions yet.</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">Type</th>
            <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">Amount</th>
            <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">Balance</th>
            <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">Description</th>
            <th className="px-4 py-2 text-left text-xs font-medium uppercase text-slate-500">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 bg-white">
          {transactions.map((tx) => (
            <tr key={tx.id}>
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
                {tx.type === 'TRANSFER' && tx.relatedAccountId && (
                  <span className="ml-1 text-xs text-slate-400">to {tx.relatedAccountId}</span>
                )}
              </td>
              <td className="px-4 py-2 text-sm text-slate-500">
                {new Date(tx.createdAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
