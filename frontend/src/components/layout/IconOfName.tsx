export default function IconOfName({name, size = 6}: {name: string, size? :number}) {
    return (
        <div className={`bg-primary text-on-primary w-${size} h-${size} flex items-center justify-center rounded font-head text-[${size*2}px] border-border`}>
        {name[0].toUpperCase()}
        </div>
    )
}