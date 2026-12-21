import { useId, useState } from "react";

export default function Input({ label, hint, error, type = "text", className = "", ...rest }) {
  const id = useId();
  const [show, setShow] = useState(false);
  const isPassword = type === "password";
  const realType = isPassword && show ? "text" : type;
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;

  return (
    <div className={`field ${error ? "field--error" : ""} ${className}`}>
      {label && <label className="field__label" htmlFor={id}>{label}</label>}
      <div className="field__wrap">
        <input id={id} type={realType} className="field__control"
          aria-invalid={!!error} aria-describedby={describedBy} {...rest} />
        {isPassword && (
          <button type="button" className="field__toggle" onClick={() => setShow((s) => !s)}>
            {show ? "Скрыть" : "Показать"}
          </button>
        )}
      </div>
      {error ? <span id={`${id}-err`} className="field__error">{error}</span>
        : hint ? <span id={`${id}-hint`} className="field__hint">{hint}</span> : null}
    </div>
  );
}
