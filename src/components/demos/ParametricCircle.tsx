import { useState } from "react";
import { Mafs, Coordinates, Plot, Point, Line } from "mafs";
import { InlineMath } from "react-katex";

interface ParametricCircleProps {
    xy: (t: number) => [number, number];
    tRange: [number, number];
    viewBox?: { x: [number, number]; y: [number, number] };
    height?: number;
    step?: number;
    xTex?: string;
    yTex?: string;
    color?: string;
}

export default function ParametricCircle({
    xy,
    tRange,
    viewBox = { x: [-3, 3], y: [-3, 3] },
    height = 300,
    step = 0.01,
    xTex,
    yTex,
    color = "#2563eb",
}: ParametricCircleProps) {
    const [t, setT] = useState(tRange[0]);
    const [x, y] = xy(t);

    return (
        <div className="mx-auto" style={{ maxWidth: 500 }}>
            <Mafs
                height={height}
                viewBox={viewBox}
                zoom={false}
                pan={false}
                preserveAspectRatio="contain"
            >
                <Coordinates.Cartesian />

                {/* Full curve, faint */}
                <Plot.Parametric xy={xy} t={tRange} color={color} opacity={0.25} />

                {/* Portion traced so far */}
                {t > tRange[0] && (
                    <Plot.Parametric xy={xy} t={[tRange[0], t]} color={color} weight={4} />
                )}

                {/* Guides from the point to the axes */}
                <Line.Segment point1={[x, 0]} point2={[x, y]} color={color} style="dashed" opacity={0.6} />
                <Line.Segment point1={[0, y]} point2={[x, y]} color={color} style="dashed" opacity={0.6} />

                <Point x={x} y={y} color={color} />
            </Mafs>

            <label htmlFor="t-slider" className="form-label mb-1">
                <InlineMath math={`t = ${t.toFixed(2)}`} />
            </label>
            <input
                id="t-slider"
                type="range"
                className="form-range"
                min={tRange[0]}
                max={tRange[1]}
                step={step}
                value={t}
                onChange={e => setT(Number(e.target.value))}
            />

            <div className="text-center">
                <InlineMath
                    math={`x = ${xTex ?? "x(t)"} = ${x.toFixed(2)}`}
                />
                <br />
                <InlineMath
                    math={`y = ${yTex ?? "y(t)"} = ${y.toFixed(2)}`}
                />
            </div>
        </div>
    );
}