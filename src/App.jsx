import Calendar from "./Calendar";
import { data } from "./data";

export default function App() {
  return (
    <Calendar
      theme="zakir"
      offset={0}
      data={data}
      title="Zakir"
      subtitle=""
      brand=""
    />
  );
}
