type Props<Value extends string> = {
  name: string;
  legend: string;
  options: [Value, string][];
  value: Value;
  onChange: (value: Value) => void;
};

export function Choice<Value extends string>({ name, legend, options, value, onChange }: Props<Value>) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold text-muted">{legend}</legend>
      <div className="flex rounded-lg bg-plum/10 p-0.5">
        {options.map(([option, label]) => (
          <label key={option} className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-md px-2 text-center text-sm has-checked:bg-white has-checked:font-semibold has-checked:shadow has-focus-visible:outline-3 has-focus-visible:outline-plum">
            <input type="radio" name={name} checked={value === option} onChange={() => onChange(option)} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
