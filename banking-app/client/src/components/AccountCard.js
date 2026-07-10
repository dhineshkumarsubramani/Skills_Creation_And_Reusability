import { Link } from 'react-router-dom';

export default function AccountCard({ account }) {
  return (
    <div className="card flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
            {account.type}
          </span>
          <span className="text-xs text-slate-500">{account.currency}</span>
        </div>
        <p className="mt-3 text-sm text-slate-500">{account.accountNumber}</p>
        <p className="mt-1 text-2xl font-bold text-slate-900">${account.balance}</p>
      </div>
      <Link
        to={`/accounts/${account.id}`}
        className="mt-4 text-sm font-semibold text-brand-600 hover:text-brand-500"
      >
        View details &rarr;
      </Link>
    </div>
  );
}
