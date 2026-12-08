import { useState } from "react";
import { InlineMath } from "react-katex";
import { Mafs, Coordinates, Point, Line } from "mafs";
import "mafs/core.css";

type Example = "number" | "2d" | "3d";

export default function DistanceExamples() {
    const [active, setActive] = useState<Example>("number");

    const examples = {
        number: {
            title: "Number Line",
            description: "The distance between two points on a number line is the absolute difference between their coordinates.",
            formula: "|a-b|",
            calculation: "|-3-2|=5",
            distance: "\text{5 units}",
        },
        "2d": {
            title: "2D Cartesian Plane",
            description: "The distance between two points is calculated using the Pythagorean theorem.",
            formula: "\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}",
            calculation: "\\sqrt{(4-1)^2+(5-1)^2}=\\sqrt{9+16}=5",
            distance: "\text{5 units}",
        },
        "3d": {
            title: "3D Cartesian Plane",
            description: "In three dimensions, the distance formula includes the difference in the z-coordinate as well.",
            formula: "\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}",
            calculation: "\\sqrt{(3-0)^2+(2-0)^2+(2-0)^2}=\\sqrt{17}",
            distance: "\\sqrt{17} \\approx 4.12 units",
        },
    };

    const example = examples[active];

    return (
        <div className="mx-auto" style={{ maxWidth: 850 }}>
            {/* Example selection */}
            <div className="btn-group d-flex mb-3" role="group">
                <button
                    className={`btn ${active === "number" ? "btn-primary" : "btn-outline-primary"}`}
                    onClick={() => setActive("number")}
                >
                    Number Line
                </button>
                <button
                    className={`btn ${active === "2d" ? "btn-primary" : "btn-outline-primary"}`}
                    onClick={() => setActive("2d")}
                >
                    2D Plane
                </button>
                <button
                    className={`btn ${active === "3d" ? "btn-primary" : "btn-outline-primary"}`}
                    onClick={() => setActive("3d")}
                >
                    3D Plane
                </button>
            </div>

            {/* Example information */}
            <div className="card">
                <div className="card-body">
                    <h4>{example.title}</h4>
                    <p>{example.description}</p>

                    {/* Number Line */}
                    {active === "number" && (
                        <Mafs height={200} viewBox={{ x: [-5, 5], y: [-1, 1] }}>
                            <Coordinates.Cartesian
                                yAxis={false}
                            />

                            <Line.Segment
                                point1={[-3, 0]}
                                point2={[2, 0]}
                                color="#2563eb"
                            />

                            <Point x={-3} y={0} color="#2563eb" />
                            <Point x={2} y={0} color="#2563eb" />
                        </Mafs>
                    )}

                    {/* 2D Cartesian Plane */}
                    {active === "2d" && (
                        <>
                            <p>Find the distance between points A <b>(1, 1)</b> and B <b>(4, 5)</b>.</p>
                            <Mafs height={300} viewBox={{ x: [-1, 6], y: [-1, 7] }}>
                                <Coordinates.Cartesian />

                                {/* Horizontal and vertical components */}
                                <Line.Segment
                                    point1={[1, 1]}
                                    point2={[4, 1]}
                                    color="#16a34a"
                                />

                                <Line.Segment
                                    point1={[4, 1]}
                                    point2={[4, 5]}
                                    color="#16a34a"
                                />

                                {/* Direct distance */}
                                <Line.Segment
                                    point1={[1, 1]}
                                    point2={[4, 5]}
                                    color="#2563eb"
                                />

                                <Point x={1} y={1} color="#2563eb" />
                                <Point x={4} y={5} color="#2563eb" />
                            </Mafs>
                        </>
                    )}

                    {/* Mafs does not support 3D */}
                    {active === "3d" && (
                        <p>Find the distance between points A <b>(0, 0, 0)</b> and B <b>(3, 3, 3)</b>.</p>
                    )}

                    <hr />

                    <div className="mb-3">
                        <strong>Formula:</strong>
                        <div className="text-center fs-5 my-2">
                            <InlineMath math={example.formula} />
                        </div>
                    </div>

                    <div className="mb-3">
                        <strong>Calculation:</strong>
                        <div className="text-center fs-5 my-2">
                            <InlineMath math={example.calculation} />
                        </div>
                    </div>

                    <div className="text-center">
                        <strong>Distance: </strong>
                        <InlineMath math={example.calculation} />
                    </div>
                </div>
            </div>
        </div>
    );
}
