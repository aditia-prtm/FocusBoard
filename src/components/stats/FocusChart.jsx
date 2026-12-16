import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { formatDue } from '../../utils/dates.js'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 shadow-md text-xs">
      <p className="font-medium text-slate-900 dark:text-slate-100">{label}</p>
      <p className="text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
        {payload[0].value} menit
      </p>
    </div>
  )
}

export default function FocusChart({ data = [] }) {
  const chartData = data.map((row) => ({
    label: formatDue(row.day),
    minutes: Number(row.total_minutes) || 0,
  }))

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
      <div>
        <h2 className="text-lg font-medium">Waktu Fokus 7 Hari Terakhir</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Total menit fokus per hari (WIB)
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#94a3b8"
              strokeOpacity={0.2}
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: 'rgba(99, 102, 241, 0.08)' }}
            />
            <Bar
              dataKey="minutes"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
