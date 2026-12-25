/* Yan yana seçenek düğmeleri; secenekler: [{ value, label }] */
export default function Secenekler({ baslik, secenekler, deger, onSec, kay }) {
  return (
    <div className={kay ? "secenekler kucuk kay" : "secenekler"} role="group" aria-label={baslik}>
      {baslik && <h2>{baslik}</h2>}
      <div>
        {secenekler.map((s) => (
          <button key={s.value} aria-pressed={deger === s.value} onClick={() => onSec(s.value)}>{s.label}</button>
        ))}
      </div>
    </div>
  );
}
