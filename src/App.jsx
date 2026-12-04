import Calendar from "./Calendar";
import { data } from "./data";

export default function App() {
  return (
    <Calendar
      theme="zakir"
      offset={0}
      data={data}
      title="Zakir · Calendrier de l’Avent du leadership"
      subtitle="Chaque jour, la carte du jour s’ouvre toute seule avec un nouveau mot de leadership."
      brand="Zakir · Contribuer, durablement"
    />
  );
}
