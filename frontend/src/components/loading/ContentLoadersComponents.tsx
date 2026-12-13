import "../../public/loaders.css";

type PageLoaderProps = {
    label?: string;
    size?: number;
};

export function PageLoader({ label = "Loading projects", size = 16 }: PageLoaderProps) {
    return (
        <div className="pl" role="status" aria-live="polite">
            <div className="pl__board" style={{ fontSize: size }} aria-hidden="true">
                <div className="pl__slot" />
                <div className="pl__slot" />
                <div className="pl__slot pl__slot--last" />
                <div className="pl__card" />
            </div>
            <p className="pl__label">
                {label}
                <span className="pl__cursor" aria-hidden="true" />
            </p>
        </div>
    );
}

export function ButtonSpinner() {
    return (
        <span className="bs" aria-hidden="true">
            <span className="bs__sq" />
            <span className="bs__sq" />
            <span className="bs__sq" />
        </span>
    );
}

const WIDTHS: [number, number][] = [
    [70, 80],
    [55, 65],
    [62, 75],
];

export function TableSkeleton({ rows = 3 }: { rows?: number }) {
    return (
        <div className="sk" role="status" aria-label="Loading content">
            {Array.from({ length: rows }, (_, i) => {
                const [first, second] = WIDTHS[i % WIDTHS.length];
                return (
                    <div className="sk__row" key={i}>
                        <div className="sk__bar" style={{ width: `${first}%` }} />
                        <div className="sk__bar" style={{ width: `${second}%` }} />
                        <div className="sk__bar" />
                    </div>
                );
            })}
        </div>
    );
}

export function HeaderSkeleton() {
    return (
        <div className="grid gap-2 pb-2" aria-hidden="true">
            <div className="sk__bar" style={{width: "12rem"}}/>
            <div className="sk__bar" style={{width: "20rem", height: "2rem"}}/>
            <div className="sk__bar" style={{width: "28rem", maxWidth: "100%"}}/>
            <div className="sk__bar" style={{width: "6rem"}}/>
        </div>
    );
}

export function CardSkeleton() {
    return (
        <div className="grid gap-2 rounded border border-border bg-surface p-5" aria-hidden="true">
            <div className="sk__bar" style={{width: "30%"}}/>
            <div className="sk__bar" style={{width: "70%"}}/>
            <div className="sk__bar" style={{width: "50%"}}/>
        </div>
    );
}