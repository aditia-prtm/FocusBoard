import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const item = payload[0].payload
  return (
    <div className="rounded-xl border border-indigo-400/30 bg-[#14093d] px-3 py-2 shadow-lg text-xs">
      <p className="font-medium text-white">{item.project_name}</p>
      <p className="text-[#f5c542] font-semibold mt-0.5">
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
    <div className="rounded-2xl border border-indigo-400/20 bg-[#1b0e52] p-5 shadow-md space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white">Fokus per Proyek</h2>
        <p className="text-xs text-indigo-200/75">
          Distribusi waktu fokus 7 hari terakhir
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-sm text-indigo-200/75">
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
                  <span className="truncate text-indigo-100">
                    {entry.project_name}
                  </span>
                </div>
                <span className="shrink-0 text-xs font-medium text-indigo-200/80 tabular-nums">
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
