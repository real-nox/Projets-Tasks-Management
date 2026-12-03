export default {
    darkMode: ["class", '[data-theme="dark"]'],
    theme: {
        extend: {
            colors: {
                bg: "var(--bg)",
                surface: "var(--surface)", "surface-2": "var(--surface-2)",
                border: "var(--border)",
                text: "var(--text)",
                muted: "var(--muted)",
                primary: "var(--primary)", "on-primary": "var(--on-primary)",
                accent: "var(--accent)", "accent-ink": "var(--accent-ink)",
                success: "var(--success)",
                info: "var(--info)",
                warning: "var(--warning)",
                danger: "var(--danger)",
            },
            borderRadius: { DEFAULT: "4px" },
            fontFamily: {
                head: ["Fraunces", "Georgia", "serif"],
                body: ["Instrument Sans", "system-ui", "sans-serif"],
                mono: ["JetBrains Mono", "monospace"],
            },
        },
    },
};