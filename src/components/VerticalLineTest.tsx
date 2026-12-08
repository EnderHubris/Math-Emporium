import {
    Mafs,
    Coordinates,
    Plot,
    Line,
    useMovablePoint
} from "mafs";

export default function VLTRender() {
    const slider = useMovablePoint([1, 0], {
        constrain: "horizontal",
    });

    const x = slider.point[0];

    const slider2 = useMovablePoint([1, 0], {
        constrain: "horizontal",
    });

    const x2 = slider2.point[0];

    return (
        <div className="d-flex container gap-4">
            <div className="col">
                <Mafs
                    height={300}
                    viewBox={{ x: [-2, 2], y: [-2, 2] }}
                >
                    <Coordinates.Cartesian subdivisions={4} />

                    <Plot.OfX
                        y={(x) => x * x}
                        color="#c025eb"
                    />

                    <Line.Segment
                        point1={[x, -4]}
                        point2={[x, 4]}
                        color="#eb4325"
                        weight={3}
                    />

                    {slider.element}
                </Mafs>
                <span>This is a function, VLT passes.</span>
            </div>

            <div className="col">
                <Mafs
                    height={300}
                    viewBox={{ x: [-2, 2], y: [-2, 2] }}
                >
                    <Coordinates.Cartesian subdivisions={4} />

                    <Plot.Parametric
                        xy={(t) => [t * t, t]}
                        t={[-4, 4]}
                        color="#c025eb"
                    />

                    <Line.Segment
                        point1={[x2, -4]}
                        point2={[x2, 4]}
                        color="#eb4325"
                        weight={3}
                    />

                    {slider2.element}
                </Mafs>
                <span>This is not a function, there exists a vertical line that intersects the graph at more than one point.</span>
            </div>
        </div>
    );
}