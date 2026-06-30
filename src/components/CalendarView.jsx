import CalendarDay from "./CalendarDay.jsx";
import { getMonthGrid, isSameMonth, toDateKey } from "../lib/dateUtils.js";

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function CalendarView({ logs, monthDate, onSelectDate, selectedDate }) {
  const monthGrid = getMonthGrid(monthDate);

  return (
    <div>
      <div className="grid grid-cols-7 gap-2 pb-2">
        {weekdays.map((weekday) => (
          <div key={weekday} className="px-1 text-center text-xs font-black text-ink/55">
            {weekday}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-2">
        {monthGrid.map((date) => {
          const dateKey = toDateKey(date);
          return (
            <CalendarDay
              key={dateKey}
              date={date}
              logs={logs.filter((log) => log.log_date === dateKey)}
              isCurrentMonth={isSameMonth(date, monthDate)}
              isSelected={selectedDate === dateKey}
              onSelect={(nextDate) => onSelectDate(toDateKey(nextDate))}
            />
          );
        })}
      </div>
    </div>
  );
}

