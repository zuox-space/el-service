import { Snowflake } from "lucide-react";
import type { CSSProperties } from "react";

/**
 * Декоративный снегопад.
 *
 * Слой не перехватывает события и не участвует в фокусе. Снежинки живут
 * только на десктопе и мобильном как визуальный фон; при включённом
 * «уменьшить движение» слой полностью скрывается.
 */
const FLAKES = [
    { left: "4%", size: 13, duration: 18, delay: -2, drift: 26, opacity: 0.2 },
    { left: "12%", size: 10, duration: 23, delay: -11, drift: -18, opacity: 0.14 },
    { left: "20%", size: 17, duration: 26, delay: -6, drift: 36, opacity: 0.17 },
    { left: "29%", size: 11, duration: 19, delay: -15, drift: -24, opacity: 0.2 },
    { left: "36%", size: 14, duration: 22, delay: -4, drift: 18, opacity: 0.13 },
    { left: "44%", size: 9, duration: 27, delay: -18, drift: -30, opacity: 0.18 },
    { left: "52%", size: 16, duration: 21, delay: -8, drift: 24, opacity: 0.14 },
    { left: "61%", size: 12, duration: 25, delay: -14, drift: -16, opacity: 0.2 },
    { left: "69%", size: 18, duration: 29, delay: -3, drift: 32, opacity: 0.12 },
    { left: "77%", size: 10, duration: 20, delay: -17, drift: -22, opacity: 0.2 },
    { left: "85%", size: 15, duration: 24, delay: -7, drift: 28, opacity: 0.15 },
    { left: "92%", size: 11, duration: 22, delay: -13, drift: -20, opacity: 0.18 },
    { left: "8%", size: 9, duration: 28, delay: -22, drift: 20, opacity: 0.12 },
    { left: "24%", size: 12, duration: 24, delay: -10, drift: -28, opacity: 0.15 },
    { left: "40%", size: 10, duration: 30, delay: -25, drift: 22, opacity: 0.12 },
    { left: "57%", size: 13, duration: 26, delay: -1, drift: -24, opacity: 0.15 },
    { left: "73%", size: 9, duration: 21, delay: -19, drift: 26, opacity: 0.16 },
    { left: "97%", size: 14, duration: 27, delay: -9, drift: -18, opacity: 0.12 },
];

export function Snowflakes() {
    return (
        <div className="snow-layer" aria-hidden="true">
            {FLAKES.map((flake, index) => (
                <Snowflake
                    key={index}
                    className="snowflake"
                    size={24}
                    strokeWidth={1.25}
                    style={
                        {
                            left: flake.left,
                            "--snow-size": `${flake.size}px`,
                            "--snow-duration": `${flake.duration}s`,
                            "--snow-delay": `${flake.delay}s`,
                            "--snow-drift": `${flake.drift}px`,
                            "--snow-opacity": flake.opacity,
                        } as CSSProperties
                    }
                />
            ))}
        </div>
    );
}
