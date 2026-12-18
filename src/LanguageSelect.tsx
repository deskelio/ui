import { useId } from 'react'

interface LanguageSelectProps<Language extends string> {
    options: readonly { value: Language; label: string }[];
    label: string;
    value: Language;
    showLabel?: boolean;
    onChange: (language: Language) => void;
}

const LanguageSelect = <Language extends string>({ value, label, options, showLabel = true, onChange }: LanguageSelectProps<Language>) => {
    const id = useId();

    return (
        <div className='flex flex-wrap items-center justify-between gap-3 cursor-pointer'>
            {showLabel && (
                <label htmlFor={id} className='text-xs uppercase tracking-widest text-theme-muted'>
                    {label}
                </label>
            )}
            <select
                id={id}
                value={value}
                onChange={(event) => {
                    const option = options.find(({ value }) => value === event.target.value);
                    if (option) {
                        onChange(option.value);
                    }
                }}
                className='border border-theme-border/30 bg-theme-surface px-3 py-2 text-xs text-theme-text outline-none focus:border-theme-accent focus:ring-1 focus:ring-theme-accent/30'
            >
                {options.map(({ value: language, label }) => (
                    <option key={language} value={language} lang={language}>
                        {label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default LanguageSelect;
