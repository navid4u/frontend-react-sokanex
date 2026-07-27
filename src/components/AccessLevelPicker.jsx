export default function AccessLevelPicker({ value = [1, 2, 3, 4, 5], onChange, label = 'سطوح دسترسی مجاز' }) {
  const levels = value.map(Number)
  const toggle = (level) => {
    const next = levels.includes(level) ? levels.filter((item) => item !== level) : [...levels, level].sort()
    if (next.length) onChange(next)
  }
  return <fieldset className="level-picker">
    <legend>{label}</legend>
    <p>کاربران کدام سطح‌ها به این محتوا دسترسی داشته باشند؟</p>
    <div>{[1, 2, 3, 4, 5].map((level) => <button type="button" key={level} className={levels.includes(level) ? 'active' : ''} onClick={() => toggle(level)}>سطح {level}</button>)}</div>
  </fieldset>
}
