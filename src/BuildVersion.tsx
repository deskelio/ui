export default function BuildVersion({ version, build }: { version: string; build: string }) {
    return (
        <p className='select-none text-center font-mono text-2xs leading-4 text-theme-muted [-webkit-touch-callout:none]'>
            {version} ({build})
        </p>
    );
}
