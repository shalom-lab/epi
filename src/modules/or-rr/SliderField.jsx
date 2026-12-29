import { useEffect, useRef, useState } from 'react'

export function SliderField({ id, label, ariaLabel, min, max, step, digits, value, onChange }) {
  const [draft, setDraft] = useState(null)
  const numberRef = useRef(null)
  const fill = ((value - min) / (max - min)) * 100

  useEffect(() => {
    if (document.activeElement !== numberRef.current) setDraft(null)
  }, [value])

  return (
    <div className="mt-2 max-[799px]:mt-[9px]">
      <div className="mb-1 flex items-center justify-between gap-2.5 max-[720px]:mb-1">
        <label className="text-sm font-[620]" htmlFor={`${id}-number`}>
          {label}
        </label>
        <input
          ref={numberRef}
          className="num-input field-value"
          type="number"
          id={`${id}-number`}
          min={min}
          max={max}
          step={step}
          value={draft ?? value.toFixed(digits)}
          onChange={(event) => {
            setDraft(event.target.value)
            if (event.target.value !== '' && event.target.validity.valid) onChange(event.target.valueAsNumber)
          }}
          onBlur={(event) => {
            if (Number.isFinite(event.target.valueAsNumber)) {
              onChange(Math.min(max, Math.max(min, event.target.valueAsNumber)))
            }
            setDraft(null)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.currentTarget.blur()
          }}
        />
      </div>
      <input
        className="range"
        type="range"
        id={`${id}-range`}
        aria-label={ariaLabel || label}
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ '--fill': `${fill}%` }}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div className="extent mt-px flex justify-between text-[11px] text-faint">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
