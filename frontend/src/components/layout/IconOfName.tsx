export default function IconOfName({name, size = 6}: { name: string, size?: number }) {
    return (
        <div
            className={"bg-primary text-on-primary flex items-center justify-center rounded font-head border-border"}
            style={{
                width: `${size * 4}px`,
                height: `${size * 4}px`,
                fontSize: `${size * 2}px`,
            }}
        >

            {name[0].toUpperCase()}
        </div>
    )
}