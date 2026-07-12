// FloatingCTA.tsx
"use client";
import { CalendarDays, MessageCircle } from "lucide-react";

export function FloatingCTA(){
return (
<>
<a className="floating-whatsapp" href="#demo"><MessageCircle size={22}/>WhatsApp</a>
<a className="floating-demo" href="#demo"><CalendarDays size={22}/>Agendar demo</a>
</>
);
}
