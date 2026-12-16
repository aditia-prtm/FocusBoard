import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const item = payload[0].payload
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-md text-xs">
      <p className="font-medium text-slate-900 dark:text-slate-100">
        {item.project_name}
      </p>
      <p className="text-slate-600 dark:text-slate-300 mt-0.5">
        {item.total_minutes} menit
      </p>
    </div>
  )
}

export default function ProjectFocusChart({ data = [] }) {
  const chartData = data.map((row) => ({
    ...row,
    total_minutes: Number(row.total_minutes) || 0,
  }))

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
      <div>
        <h2 className="text-lg font-medium">Fokus per Proyek</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Distribusi waktu fokus 7 hari terakhir
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-sm text-slate-500 dark:text-slate-400">
          Belum ada sesi fokus dalam 7 hari terakhir.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="total_minutes"
                  nameKey="project_name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.project_id}
                      fill={entry.color || '#6366f1'}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <ul className="space-y-2.5">
            {chartData.map((entry) => (
              <li
                key={entry.project_id}
                className="flex items-center justify-between gap-2 text-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-3 w-3 rounded-full shrink-0"
                    style={{ backgroundColor: entry.color || '#6366f1' }}
                    aria-hidden="true"
                  />
                  <span className="truncate text-slate-700 dark:text-slate-200">
                    {entry.project_name}
                  </span>
                </div>
                <span className="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  {entry.total_minutes} mnt
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
