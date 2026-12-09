import { useState } from "react";
import { Mafs, Coordinates, Point, Line } from "mafs";
import ScrollMath from "../tex/ScrollMath";

type Example = "number" | "2d" | "3d";

// \sqrt with a height strut so the top bar isn't clipped by the scroll box
const root = (inner: string) => String.raw`\sqrt{\rule[-0.35em]{0pt}{1.15em} ${inner}}`;

const EXAMPLES: Record<Example, {
    label: string;
    title: string;
    description: string;
    prompt: React.ReactNode;
    formula: string;
    calculation: string;
    distance: string;
}> = {
    number: {
        label: "Number Line",
        title: "Number Line",
        description:
            "The distance between two points on a number line is the absolute difference between their coordinates.",
        prompt: <>Find the distance between <b>-3</b> and <b>2</b>.</>,
        formula: String.raw`|a-b|`,
        calculation: String.raw`|-3-2|=5`,
        distance: String.raw`5\text{ units}`,
    },
    "2d": {
        label: "2D Plane",
        title: "2D Cartesian Plane",
        description: "The distance between two points is calculated using the Pythagorean theorem.",
        prompt: <>Find the distance between points A <b>(1, 1)</b> and B <b>(4, 5)</b>.</>,
        formula: root(String.raw`(x_2-x_1)^2+(y_2-y_1)^2`),
        calculation: `${root(String.raw`(4-1)^2+(5-1)^2`)}=${root("9+16")}=5`,
        distance: String.raw`5\text{ units}`,
    },
    "3d": {
        label: "3D Plane",
        title: "3D Cartesian Plane",
        description:
            "In three dimensions, the distance formula includes the difference in the z-coordinate as well.",
        prompt: <>Find the distance between points A <b>(0, 0, 0)</b> and B <b>(3, 2, 2)</b>.</>,
        formula: root(String.raw`(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2`),
        calculation: `${root(String.raw`(3-0)^2+(2-0)^2+(2-0)^2`)}=${root("17")}`,
        distance: String.raw`${root("17")}\approx 4.12\text{ units}`,
    },
};

const ORDER: Example[] = ["number", "2d", "3d"];

export default function DistanceExamples() {
    const [active, setActive] = useState<Example>("number");
    const example = EXAMPLES[active];

    return (
        <div className="mx-auto" style={{ maxWidth: 850 }}>
            {/* Example selection */}
            <div className="btn-group d-flex mb-3" role="group" aria-label="Distance example">
                {ORDER.map(key => (
                    <button
                        key={key}
                        type="button"
                        className={`btn flex-fill ${active === key ? "btn-primary" : "btn-outline-primary"}`}
                        aria-pressed={active === key}
                        onClick={() => setActive(key)}
                    >
                        {EXAMPLES[key].label}
                    </button>
                ))}
            </div>

            <div className="card">
                <div className="card-body">
                    <h4>{example.title}</h4>
                    <p>{example.description}</p>
                    <p>{example.prompt}</p>

                    {active === "number" && (
                        <Mafs
                            height={120}
                            viewBox={{ x: [-5, 5], y: [-1, 1] }}
                            preserveAspectRatio={false}
                            zoom={false}
                            pan={false}
                        >
                            <Coordinates.Cartesian yAxis={false} />
                            <Line.Segment point1={[-3, 0]} point2={[2, 0]} color="#2563eb" />
                            <Point x={-3} y={0} color="#2563eb" />
                            <Point x={2} y={0} color="#2563eb" />
                        </Mafs>
                    )}

                    {active === "2d" && (
                        <Mafs height={300} viewBox={{ x: [-1, 6], y: [-1, 7] }} zoom={false} pan={false}>
                            <Coordinates.Cartesian />

                            {/* Horizontal and vertical components */}
                            <Line.Segment point1={[1, 1]} point2={[4, 1]} color="#16a34a" />
                            <Line.Segment point1={[4, 1]} point2={[4, 5]} color="#16a34a" />

                            {/* Direct distance */}
                            <Line.Segment point1={[1, 1]} point2={[4, 5]} color="#2563eb" />

                            <Point x={1} y={1} color="#2563eb" />
                            <Point x={4} y={5} color="#2563eb" />
                        </Mafs>
                    )}

                    {/* Mafs does not support 3D, so the 3D case is text and math only */}

                    <hr />

                    <div className="mb-3 text-center">
                        <strong className="d-block text-start">Formula:</strong>
                        <ScrollMath math={example.formula} display className="my-2" />
                    </div>

                    <div className="mb-3 text-center">
                        <strong className="d-block text-start">Calculation:</strong>
                        <ScrollMath math={example.calculation} display className="my-2" />
                    </div>

                    <div className="text-center">
                        <strong>Distance: </strong>
                        <ScrollMath math={example.distance} />
                    </div>
                </div>
            </div>
        </div>
    );
}