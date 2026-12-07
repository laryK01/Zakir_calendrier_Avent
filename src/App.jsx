import Calendar from "./Calendar";
import { data } from "./data";

export default function App() {
  return (
    <Calendar
      theme="zakir"
      offset={0}
      data={data}
      logo="/zakir-logo.jpeg"
      title="Calendrier de l'Avent"
      subtitle="Un jour, une inspiration avec Zakir"
      brand=""
    />
  );
}
