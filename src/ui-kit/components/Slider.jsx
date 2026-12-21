import { useId } from "react";

export default function Slider({ label, value, onChange, min = 0, max = 100, step = 1, unit = "", disabled }) {
  const id = useId();
  const fill = ((value - min) / (max - min)) * 100;
  return (
    <div className="slider">
      <div className="slider__head">
        <label htmlFor={id}>{label}</label>
        <span className="slider__value">{value}{unit}</span>
      </div>
      <input id={id} type="range" className="slider__input" min={min} max={max} step={step}
        value={value} disabled={disabled} style={{ "--fill": `${fill}%` }}
        onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}
