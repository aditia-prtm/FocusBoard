import { format } from 'date-fns'
import { id as idLocale } from 'date-fns/locale'
import { STATUS, TIMEZONE } from './constants.js'

export function todayInTimezone(tz = TIMEZONE) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(new Date())
}

export function isOverdue(task) {
  if (!task?.due_date || task.status === STATUS.DONE) return false
  return task.due_date < todayInTimezone()
}

export function isDueToday(dueDate) {
  if (!dueDate) return false
  return dueDate === todayInTimezone()
}

export function formatDue(dateStr) {
  if (!dateStr) return ''
  const [year, month, day] = dateStr.split('-').map(Number)
  if (!year || !month || !day) return dateStr
  const date = new Date(year, month - 1, day)
  const currentYear = Number(todayInTimezone().slice(0, 4))
  return format(date, year === currentYear ? 'd MMM' : 'd MMM yyyy', {
    locale: idLocale,
  })
}

export function formatMMSS(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds))
  const mins = String(Math.floor(safe / 60)).padStart(2, '0')
  const secs = String(safe % 60).padStart(2, '0')
  return `${mins}:${secs}`
}
