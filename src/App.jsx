import companies from './data/companies.json'

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-semibold text-slate-900">
          Company Search
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          {companies.length} company records loaded successfully
        </p>

        <div className="mt-6 rounded-lg border border-slate-200 p-4">
          <p className="font-medium text-slate-900">
            {companies[0].name}
          </p>

          <p className="mt-1 font-mono text-xs text-slate-500">
            {companies[0].company_number}
          </p>

          <p className="mt-2 text-sm text-slate-600">
            {companies[0].state}
          </p>
        </div>
      </div>
    </main>
  )
}