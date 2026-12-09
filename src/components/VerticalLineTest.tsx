import type { ReactNode } from "react";
import { Mafs, Coordinates, Plot, Line, useMovablePoint } from "mafs";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function VLTPanel({ curve, caption }: { curve: ReactNode; caption: string }) {
    const slider = useMovablePoint([1, 0], {
        // horizontal only, and kept inside the visible range so the handle can't get lost
        constrain: ([x]) => [clamp(x, -2, 2), 0],
    });
    const x = slider.point[0];

    return (
        <figure className="m-0">
            <div className="mx-auto" style={{ maxWidth: 360 }}>
                <Mafs
                    height={300}
                    viewBox={{ x: [-2, 2], y: [-2, 2] }}
                    zoom={false}
                    pan={false}
                >
                    <Coordinates.Cartesian subdivisions={4} />

                    {curve}

                    <Line.Segment
                        point1={[x, -4]}
                        point2={[x, 4]}
                        color="#eb4325"
                        weight={3}
                    />

                    {slider.element}
                </Mafs>
            </div>
            <figcaption className="text-center mt-2">{caption}</figcaption>
        </figure>
    );
}

export default function VLTRender() {
    return (
        <div className="row g-4">
            <div className="col-12 col-md-6">
                <VLTPanel
                    curve={<Plot.OfX y={(x) => x * x} color="#c025eb" />}
                    caption="This is a function, VLT passes."
                />
            </div>

            <div className="col-12 col-md-6">
                <VLTPanel
                    curve={
                        <Plot.Parametric
                            xy={(t) => [t * t, t]}
                            t={[-4, 4]}
                            color="#c025eb"
                        />
                    }
                    caption="This is not a function: a vertical line can intersect the graph at more than one point."
                />
            </div>
        </div>
    );
}