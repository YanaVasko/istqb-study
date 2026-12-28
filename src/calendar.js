/* A month calendar for choosing one day. Days are texts such as "2027-02-12", so time zones can't shift them */
import { useState } from "react";

const pad = n => String(n).padStart(2, "0");
const dayId = (y, m, d) => `${y}-${pad(m + 1)}-${pad(d)}`;
const WEEK = [["Mo", "Monday"], ["Tu", "Tuesday"], ["We", "Wednesday"], ["Th", "Thursday"], ["Fr", "Friday"], ["Sa", "Saturday"], ["Su", "Sunday"]];
export const formatDay = (day, options = {weekday: "long", day: "numeric", month: "long", year: "numeric"}) => new Date(`${day}T12:00`).toLocaleDateString("en-GB", options);

/* `today` is also the first day that can be chosen */
export function Calendar({value, today, onChange}) {
  const [shown, setShown] = useState(() => (value >= today ? value : today).slice(0, 7));
  const [y, m] = [Number(shown.slice(0, 4)), Number(shown.slice(5)) - 1];
  const turn = by => { const d = new Date(y, m + by, 1); setShown(dayId(d.getFullYear(), d.getMonth(), 1).slice(0, 7)); };
  const before = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate(); // the week starts on Monday
  const arrow = (by, label, path, disabled) => <button type="button" className="press" aria-label={label} disabled={disabled} onClick={() => turn(by)}>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>
  </button>;
  return (
    <div className="calendar">
      <header>
        {arrow(-1, "Previous month", "M15 6l-6 6 6 6", shown <= today.slice(0, 7))}
        <b aria-live="polite">{formatDay(`${shown}-01`, {month: "long", year: "numeric"})}</b>
        {arrow(1, "Next month", "M9 6l6 6-6 6")}
      </header>
      <div className="days">
        {WEEK.map(([short, name]) => <abbr key={short} title={name}>{short}</abbr>)}
        {Array.from({length: days}, (_, i) => {
          const day = dayId(y, m, i + 1);
          return <button type="button" key={day} disabled={day < today} aria-label={formatDay(day)} aria-pressed={day === value} aria-current={day === today ? "date" : undefined}
            style={i ? undefined : {gridColumnStart: before + 1}} onClick={() => onChange(day)}>{i + 1}</button>;
        })}
      </div>
    </div>
  );
}
