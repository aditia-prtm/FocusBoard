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
    <div className="rounded-xl border border-indigo-400/30 bg-[#14093d] px-3 py-2 shadow-lg text-xs">
      <p className="font-medium text-white">{label}</p>
      <p className="text-[#f5c542] font-semibold mt-0.5">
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
    <div className="rounded-2xl border border-indigo-400/20 bg-[#1b0e52] p-5 shadow-md space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-white">Waktu Fokus 7 Hari Terakhir</h2>
        <p className="text-xs text-indigo-200/75">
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
              stroke="#818cf8"
              strokeOpacity={0.2}
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: '#c7d2fe' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12, fill: '#c7d2fe' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: 'rgba(245, 197, 66, 0.1)' }}
            />
            <Bar
              dataKey="minutes"
              fill="#f5c542"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
