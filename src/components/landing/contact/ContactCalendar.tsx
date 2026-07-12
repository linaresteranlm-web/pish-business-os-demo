// ContactCalendar.tsx
"use client";
import { CalendarDays, Clock3, MapPin, Video } from "lucide-react";

const slots=[
"09:00","10:00","11:00","12:00",
"15:00","16:00","17:00"
];

export function ContactCalendar(){
return(
<section className="calendar-section">
<div className="calendar-card">
<div className="calendar-info">
<span>AGENDA TU DEMO</span>
<h2>Escoge un horario tentativo</h2>
<p>En la versión final este componente se conectará con Google Calendar, Outlook o Microsoft 365 para mostrar disponibilidad en tiempo real.</p>

<div className="meeting-features">
<div><Video size={18}/> Videollamada Microsoft Teams</div>
<div><Clock3 size={18}/> 45 minutos</div>
<div><MapPin size={18}/> Remoto o presencial</div>
</div>
</div>

<div className="calendar-panel">
<h3>Horarios disponibles</h3>

<div className="slot-grid">
{slots.map(slot=>(
<button key={slot} className="slot-btn">{slot}</button>
))}
</div>

<button className="confirm-slot">
<CalendarDays size={18}/>
Reservar horario
</button>
</div>
</div>
</section>
)}
