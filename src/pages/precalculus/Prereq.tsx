import { Circle, Coordinates, Line, Mafs, Plot, Point, Polygon, } from "mafs";
import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ExpressionDisplay from "../../components/tex/ExprDisplay";
import DistanceExamples from "../../components/demos/DistanceExamples";
import CrossRef from "../../components/demos/CrossReference";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";

const TOC: TocItem[] = [
    { id: "section1", title: "Set Notation", subsections: [] },
    { id: "section2", title: "Intervals", subsections: [] },
    { id: "section3", title: "Distance Formula", subsections: [] },
    { id: "section4", title: "Pythagorean Theorem", subsections: [] },
    { id: "section5", title: "Mid-Point Formula", subsections: [] },
    { id: "section6", title: "Circles", subsections: [] },
    { id: "section7", title: "Linear Functions", subsections: [] },
    { id: "section8", title: "Inequalities", subsections: [] },
    { id: "section9", title: "Slope", subsections: [] },
    {
        id: "section10", title: "Quadratics",
        subsections: [
            { id: "section10-b", title: "Solving Quadratics" },
        ]
    },
    { id: "section11", title: "Complex Numbers", subsections: [] },
];

export default function Prerequisite() {
    return (
        <>
            <h1>Pre-requisite</h1>
            <p className="text-muted">
                This section will cover various Algebra topics you are expected to understand before moving forward.
                These topics include: set-notation, intervals, distance formula, linear functions, inequalities, slope,
                quadratics, and complex numbers.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">
                <section id="section1">
                    <h2>Set Notation</h2>
                    
                    <ExpressionDisplay
                        title="Set-builder notation"
                        expr={String.raw`x \leq 2 \rightarrow \{ x : x \leq 2 \}`}
                        description={`
                            Set-builder notation allows us to define a set of values following a desired rule or property.
                            In the proximate display we are defining the Set-builder notation for the following inequality
                            regard all elements whose value is less-than or equal to 2.\\n
                            The example notation is read as "the set of all x values such that x is less-than or equal to 2".\\n
                            In Mathematics these sets tend to use special symbols regarding association and number-groups.
                            Sets are also useful when we have a large range of data but only desire a sub-set of it.
                        `}
                    />

                    <PracticeSection
                        id="set-notation-1"
                        problems={[
                            {
                                prompt: <>Write <InlineMath  math="y \geq 2" /> in Set-builder notation.</>,
                                solution: <InlineMath  math="\{ y : y \geq 2 \}" />,
                            },
                            {
                                prompt: <>Write <InlineMath  math="-1 < z \leq 4" /> in Set-builder notation.</>,
                                solution: <InlineMath  math="\{ z : -1 < z \leq 4 \}" />,
                            },
                        ]}
                    />
                </section>

                <section id="section2">
                    <h2>Intervals</h2>

                    <ExpressionDisplay
                        title="Interval notation"
                        expr={String.raw`x \leq 2 \rightarrow ( -\infty, 2 ] \text{",  } -4 < y \leq 7 \rightarrow (-4, 7]`}
                        description={`
                            Interval notation is a simple way to derive a continuous range of desired numbers
                            along a number line. In this notation parentheses means "not-included" and brackets
                            means "included".\\n
                            Keep in mind that INFINITY is considered not-included, this is
                            because infinity is considered an unbounded value. In some instances you may encounter
                            a group of intervals connected through special symbols like union (U) to stitch two
                            separate intervals together.
                        `}
                    />

                    <div className="d-flex flex-column mt-3 gap-2">
                        {/* Row 1: stacks on phones, side by side from md up */}
                        <div className="d-flex flex-column flex-md-row align-items-center justify-content-center gap-2 gap-md-3">
                            <div className="w-100" style={{ maxWidth: 450 }}>
                                <Mafs
                                    height={90}
                                    viewBox={{ x: [-4, 5], y: [-1, 1] }}
                                    zoom={false}
                                    pan={false}
                                    preserveAspectRatio={false}
                                >
                                    <Coordinates.Cartesian yAxis={false} subdivisions={1} />

                                    {/* Interval line, sitting on the x-axis */}
                                    <Line.Segment point1={[-2, 0]} point2={[3, 0]} color="#2563eb" />

                                    {/* Open endpoint at -2 */}
                                    <Circle center={[-2, 0]} radius={0.12} color="#2563eb" fillOpacity={0} />

                                    {/* Closed endpoint at 3 */}
                                    <Point x={3} y={0} color="#2563eb" />
                                </Mafs>
                            </div>

                            {/* Scrolls sideways instead of overflowing on very narrow screens */}
                            <div className="overflow-x-auto mw-100 text-center">
                                <InlineMath math="(-2, 3] \rightarrow -2 < x \leq 3" />
                            </div>
                        </div>

                        {/* Row 2: caption */}
                        <p className="px-md-5 mb-0">
                            This number-line depicts how we would visualize and graph the interval for{" "}
                            <InlineMath math="-2 < x \leq 3" />.
                        </p>
                    </div>

                    <PracticeSection
                        id="interval-notation-1"
                        problems={[
                            {
                                prompt: <>Write <InlineMath  math="y \geq 2" /> in Interval notation.</>,
                                solution: <InlineMath  math="[2, \infty) \text{ Remember Infinity is unbounded}" />,
                            },
                            {
                                prompt: <>Write <InlineMath  math="-5 \leq z < 13" /> in Interval notation.</>,
                                solution: <InlineMath  math="[-5, 13)" />,
                            },
                            {
                                prompt: <>Write <InlineMath  math="-1 \leq k \leq 4" /> in Interval notation.</>,
                                solution: <InlineMath  math="[-1, 4]" />,
                            },
                        ]}
                    />
                </section>

                <section id="section3">
                    <h2>Distance Formula</h2>
                    
                    <div className="px-md-5">
                        <p>The distance formula is defined for many contexts:</p>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li>
                                Number Line:{" "}
                                <ScrollMath math={String.raw`|a - b| \text{ or } |b - a|`} />
                            </li>
                            <li>
                                2D Cartesian Plane:{" "}
                                <ScrollMath math={String.raw`\sqrt{\rule[-0.35em]{0pt}{1.15em} (x_2 - x_1)^2 + (y_2 - y_1)^2}`} />
                            </li>
                            <li>
                                3D Cartesian Plane:{" "}
                                <ScrollMath math={String.raw`\sqrt{\rule[-0.35em]{0pt}{1.15em} (x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}`} />
                            </li>
                        </ul>

                        <DistanceExamples />
                    </div>

                    <PracticeSection
                        id="distance-formula-1"
                        problems={[
                            // Number Line
                            {
                                prompt: <>Find the distance between <InlineMath math="a=-4" /> and <InlineMath math="b=7" /> on a number line.</>,
                                solution: <InlineMath math="|-4-7|=|-11|=11 \text{ units}" />,
                            },
                            {
                                prompt: <>Find the distance between <InlineMath math="x=12" /> and <InlineMath math="y=-3" /> on a number line.</>,
                                solution: <InlineMath math="|12-(-3)|=15 \text{ units}" />,
                            },

                            // 2D Cartesian Plane
                            {
                                prompt: <>Find the distance between <InlineMath math="A(1,2)" /> and <InlineMath math="B(4,6)" />.</>,
                                solution: <ScrollMath math="d=\sqrt{(4-1)^2+(6-2)^2}=\sqrt{9+16}=5 \text{ units}" />,
                            },
                            {
                                prompt: <>Find the distance between <InlineMath math="A(-2,3)" /> and <InlineMath math="B(4,-5)" />.</>,
                                solution: <ScrollMath math="d=\sqrt{(4+2)^2+(-5-3)^2}=\sqrt{36+64}=10 \text{ units}" />,
                            },
                            {
                                prompt: <>Find the distance between <InlineMath math="A(0,0)" /> and <InlineMath math="B(5,12)" />.</>,
                                solution: <ScrollMath math="d=\sqrt{5^2+12^2}=\sqrt{169}=13 \text{ units}" />,
                            },

                            // 3D Cartesian Plane
                            {
                                prompt: <>Find the distance between <InlineMath math="A(0,0,0)" /> and <InlineMath math="B(2,3,6)" />.</>,
                                solution: <ScrollMath math="d=\sqrt{2^2+3^2+6^2}=\sqrt{49}=7 \text{ units}" />,
                            },
                            {
                                prompt: <>Find the distance between <InlineMath math="A(1,2,3)" /> and <InlineMath math="B(4,6,3)" />.</>,
                                solution: <ScrollMath math="d=\sqrt{(4-1)^2+(6-2)^2+(3-3)^2}=5 \text{ units}" />,
                            },
                            {
                                prompt: <>Find the distance between <InlineMath math="A(-1,-2,-3)" /> and <InlineMath math="B(2,2,1)" />.</>,
                                solution: <ScrollMath math="d=\sqrt{3^2+4^2+4^2}=\sqrt{41} \text{ units}" />,
                            },
                        ]}
                    />
                </section>
                
                <section id="section4">
                    <h2>Pythagorean Theorem</h2>

                    <div className="mx-5">
                        <p>
                            The <strong>Pythagorean Theorem</strong> describes the
                            relationship between the three sides of a right triangle.
                            It states that the sum of the squares of the two shorter
                            sides (legs) is equal to the square of the longest side
                            (hypotenuse).
                        </p>

                        <div className="text-center my-4">
                            <InlineMath math="a^2 + b^2 = c^2" />
                        </div>

                        <h4>Interactive Example</h4>

                        <p>
                            Consider a right triangle with legs of length 3 and 4.
                            We can use the Pythagorean Theorem to find the
                            hypotenuse.
                        </p>

                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={250} viewBox={{ x: [-1, 5], y: [-1, 5] }} pan={false}>
                                <Coordinates.Cartesian />

                                {/* Triangle */}
                                <Polygon
                                    points={[
                                        [0, 0],
                                        [4, 0],
                                        [0, 3],
                                    ]}
                                    color="#2563eb"
                                />

                                {/* Hypotenuse */}
                                <Line.Segment
                                    point1={[4, 0]}
                                    point2={[0, 3]}
                                    color="#16a34a"
                                />

                                <Point x={0} y={0} color="#2563eb" />
                                <Point x={4} y={0} color="#2563eb" />
                                <Point x={0} y={3} color="#2563eb" />
                            </Mafs>
                        </div>

                        <div className="text-center my-3">
                            <p><InlineMath math="a=3,\quad b=4" /></p>
                            <InlineMath math="3^2+4^2=c^2" />
                            <br />
                            <InlineMath math="9+16=c^2" />
                            <br />
                            <InlineMath math="25=c^2" />
                            <br />
                            <InlineMath math="c=\sqrt{25}=5" />
                        </div>

                        <p>
                            Therefore, the hypotenuse is <strong>5 units</strong>.
                            This is a common example of a <strong>3-4-5 right
                            triangle</strong>.
                        </p>

                        <hr />

                        <h4>When Can You Use the Pythagorean Theorem?</h4>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li>The triangle must be a right triangle.</li>
                            <li>You must know at least two side lengths.</li>
                            <li>The hypotenuse must always be opposite the right angle.</li>
                            <li>All side lengths are positive.</li>
                        </ul>

                        <h4>Practice Problems</h4>

                        <PracticeSection
                            id="pythagorean-theorem-1"
                            problems={[
                                {
                                    prompt: <>A right triangle has legs of length <InlineMath math="6" /> and <InlineMath math="8" />. Find the hypotenuse.</>,
                                    solution: <ScrollMath math="c=\sqrt{6^2+8^2}=\sqrt{100}=10 \text{ units}" />,
                                },
                                {
                                    prompt: <>A right triangle has legs of length <InlineMath math="5" /> and <InlineMath math="12" />. Find the hypotenuse.</>,
                                    solution: <ScrollMath math="c=\sqrt{5^2+12^2}=\sqrt{169}=13 \text{ units}" />,
                                },
                                {
                                    prompt: <>A right triangle has a hypotenuse of <InlineMath math="10" /> and one leg of <InlineMath math="6" />. Find the missing leg.</>,
                                    solution: <ScrollMath math="a=\sqrt{10^2-6^2}=\sqrt{64}=8 \text{ units}" />,
                                },
                                {
                                    prompt: <>A right triangle has a hypotenuse of <InlineMath math="17" /> and one leg of <InlineMath math="8" />. Find the missing leg.</>,
                                    solution: <ScrollMath math="a=\sqrt{17^2-8^2}=\sqrt{225}=15 \text{ units}" />,
                                },
                                {
                                    prompt: <>A ladder is placed 5 feet away from a wall. The ladder reaches 12 feet up the wall. How long is the ladder?</>,
                                    solution: <ScrollMath math="c=\sqrt{5^2+12^2}=\sqrt{169}=13 \text{ feet}" />,
                                },
                            ]}
                        />
                    </div>
                </section>

                <section id="section5">
                    <h2>Mid-Point Formula</h2>

                    <div className="mx-5">
                        <p>
                            The <strong>Mid-Point Formula</strong> is used to find
                            the point that lies exactly halfway between two points
                            on a Cartesian plane.
                        </p>

                        <div className="text-center my-4">
                            <ScrollMath math="M=\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)" display className="my-2" />
                        </div>

                        <h4>Understanding the Formula</h4>
                        <ul style={{ lineHeight: 1.8 }}>
                            <li><ScrollMath math="(x_1,y_1)" display /> - Coordinates of the first point.</li>
                            <li><ScrollMath math="(x_2,y_2)" display /> - Coordinates of the second point.</li>
                            <li><InlineMath math="M" /> - The midpoint between the two points.</li>
                        </ul>

                        <h4>Example</h4>
                        <p>
                            Find the midpoint between <InlineMath math="A(2,2)" />
                            and <InlineMath math="B(6,6)" />.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="M=\left(\frac{2+6}{2},\frac{2+6}{2}\right)" display /><br />
                            <ScrollMath math="M=\left(\frac{8}{2},\frac{8}{2}\right)" display /><br />
                            <ScrollMath math="M=(4,4)" display />
                        </div>

                        <p>
                            The midpoint is <strong>(4, 4)</strong>.
                        </p>

                        <h4>Visual Example</h4>
                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={250} viewBox={{ x: [0, 8], y: [0, 8] }} pan={false}>
                                <Coordinates.Cartesian />
                                <Line.Segment
                                    point1={[2, 2]}
                                    point2={[6, 6]}
                                    color="#2563eb"
                                />
                                <Point x={2} y={2} color="#2563eb" />
                                <Point x={6} y={6} color="#2563eb" />
                                <Point x={4} y={4} color="#16a34a" />
                            </Mafs>
                        </div>

                        <p className="text-center">
                            <span style={{ color: "#2563eb" }}>● Endpoints</span>
                            {" | "}
                            <span style={{ color: "#16a34a" }}>● Midpoint</span>
                        </p>

                        <h4>Practice Problems</h4>
                        <PracticeSection
                            id="midpoint-formula-1"
                            problems={[
                                {
                                    prompt: <>Find the midpoint between <InlineMath math="A(2,4)" /> and <InlineMath math="B(8,10)" />.</>,
                                    solution: <ScrollMath math="M=\left(\frac{2+8}{2},\frac{4+10}{2}\right)=(5,7)" />,
                                },
                                {
                                    prompt: <>Find the midpoint between <InlineMath math="A(-4,2)" /> and <InlineMath math="B(6,8)" />.</>,
                                    solution: <ScrollMath math="M=\left(\frac{-4+6}{2},\frac{2+8}{2}\right)=(1,5)" />,
                                },
                                {
                                    prompt: <>Find the midpoint between <InlineMath math="A(-5,-3)" /> and <InlineMath math="B(3,7)" />.</>,
                                    solution: <ScrollMath math="M=\left(\frac{-5+3}{2},\frac{-3+7}{2}\right)=(-1,2)" />,
                                },
                                {
                                    prompt: <>One endpoint is <InlineMath math="A(2,4)" /> and the midpoint is <InlineMath math="M(5,7)" />. Find the other endpoint.</>,
                                    solution: <ScrollMath math="B=(2(5)-2,2(7)-4)=(8,10)" />,
                                },
                                {
                                    prompt: <>Find the midpoint between <InlineMath math="A(1,-6)" /> and <InlineMath math="B(9,2)" />.</>,
                                    solution: <ScrollMath math="M=\left(\frac{1+9}{2},\frac{-6+2}{2}\right)=(5,-2)" />,
                                },
                            ]}
                        />
                    </div>
                </section>
                
                <section id="section6">
                    <h2>Circles</h2>

                    <div className="mx-5">
                        <p>
                            A <strong>circle</strong> is a collection of points on a
                            Cartesian plane that are all the same distance from a
                            fixed point called the center.
                        </p>

                        <h4>Circle Equation</h4>
                        <p>The standard form of a circle equation is:</p>

                        <div className="text-center my-4">
                            <InlineMath math="(x-h)^2+(y-k)^2=r^2" />
                        </div>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><InlineMath math="(h,k)" /> - The center of the circle.</li>
                            <li><InlineMath math="r" /> - The radius of the circle.</li>
                        </ul>

                        <h4>Example</h4>
                        <p>
                            Find the equation of a circle with center <InlineMath math="(2,3)" /> and radius <InlineMath math="4" />.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="(x-2)^2+(y-3)^2=4^2" />
                            <br />
                            <InlineMath math="(x-2)^2+(y-3)^2=16" />
                        </div>

                        <p>
                            The equation of the circle is
                            <ScrollMath math="(x-2)^2+(y-3)^2=16" />.
                        </p>

                        <h4>Visual Example</h4>
                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={300} viewBox={{ x: [-4, 8], y: [-3, 9] }} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.Parametric
                                    xy={(t) => [
                                        2 + 4 * Math.cos(t),
                                        3 + 4 * Math.sin(t),
                                    ]}
                                    t={[0, 2 * Math.PI]}
                                    color="#2563eb"
                                />
                                <Point x={2} y={3} color="#16a34a" />
                                <Line.Segment
                                    point1={[2, 3]}
                                    point2={[6, 3]}
                                    color="#16a34a"
                                />
                            </Mafs>
                        </div>

                        <p className="text-center">
                            <span style={{ color: "#16a34a" }}>● Center and radius</span>
                            {" | "}
                            <span style={{ color: "#2563eb" }}>● Circle</span>
                        </p>

                        <h4>Finding the Center and Radius</h4>
                        <p>
                            Given the equation:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="(x+3)^2+(y-2)^2=25" />
                        </div>

                        <p>
                            We can identify the center and radius by comparing it
                            with the standard equation.
                        </p>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li>Center: <InlineMath math="(-3,2)" /></li>
                            <li>Radius: <InlineMath math="\sqrt{25}=5" /></li>
                        </ul>

                        <h4>Practice Problems</h4>
                        <PracticeSection
                            id="circles-1"
                            problems={[
                                {
                                    prompt: <>Write the equation of a circle centered at <InlineMath math="(0,0)" /> with radius <InlineMath math="5" />.</>,
                                    solution: <ScrollMath math="x^2+y^2=25" />,
                                },
                                {
                                    prompt: <>Write the equation of a circle centered at <InlineMath math="(3,4)" /> with radius <InlineMath math="2" />.</>,
                                    solution: <ScrollMath math="(x-3)^2+(y-4)^2=4" />,
                                },
                                {
                                    prompt: <>Find the center and radius of <ScrollMath math="(x-5)^2+(y+2)^2=49" />.</>,
                                    solution: <ScrollMath math="\text{Center: }(5,-2),\quad r=7" />,
                                },
                                {
                                    prompt: <>Find the center and radius of <ScrollMath math="(x+4)^2+(y-6)^2=9" />.</>,
                                    solution: <ScrollMath math="\text{Center: }(-4,6),\quad r=3" />,
                                },
                                {
                                    prompt: <>A circle has center <InlineMath math="(-2,3)" /> and passes through <InlineMath math="(1,7)" />. Find its equation.</>,
                                    solution: <ScrollMath math="r=\sqrt{3^2+4^2}=5,\quad (x+2)^2+(y-3)^2=25" />,
                                },
                            ]}
                        />
                    </div>
                </section>

                <section id="section7">
                    <h2>Linear Functions</h2>

                    <div className="mx-5">
                        <p>
                            A <strong>linear function</strong> is a function whose
                            graph forms a straight line. Linear functions describe
                            relationships where the rate of change remains constant.
                        </p>

                        <h4>Slope-Intercept Form</h4>
                        <div className="text-center my-4">
                            <InlineMath math="y=mx+b" />
                        </div>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><InlineMath math="m" /> - The slope of the line.</li>
                            <li><InlineMath math="b" /> - The y-intercept.</li>
                            <li><InlineMath math="x" /> - The input variable.</li>
                            <li><InlineMath math="y" /> - The output variable.</li>
                        </ul>

                        <h4>Understanding the Y-Intercept</h4>
                        <p>
                            The y-intercept is the point where the line crosses
                            the y-axis. It occurs when <InlineMath math="x=0" />.
                        </p>

                        <h4>Example</h4>
                        <p>
                            Consider the linear function:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="y=2x+1" />
                        </div>

                        <p>
                            Its slope is 2 and its y-intercept is 1.
                            We can calculate some points on the line:
                        </p>

                        <table className="table table-bordered text-center">
                            <thead>
                                <tr>
                                    <th>x</th>
                                    <th>Calculation</th>
                                    <th>y</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td>-1</td><td>2(-1) + 1</td><td>-1</td></tr>
                                <tr><td>0</td><td>2(0) + 1</td><td>1</td></tr>
                                <tr><td>1</td><td>2(1) + 1</td><td>3</td></tr>
                                <tr><td>2</td><td>2(2) + 1</td><td>5</td></tr>
                            </tbody>
                        </table>

                        <h4>Visual Example</h4>
                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={280} viewBox={{ x: [-5, 5], y: [-6, 7] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.OfX
                                    y={(x) => 2 * x + 1}
                                    color="#2563eb"
                                />

                                <Point x={-1} y={-1} color="#16a34a" />
                                <Point x={0} y={1} color="#16a34a" />
                                <Point x={1} y={3} color="#16a34a" />
                                <Point x={2} y={5} color="#16a34a" />
                            </Mafs>
                        </div>

                        <p className="text-center">
                            <InlineMath math="y=2x+1" />
                        </p>

                        <h4>Practice Problems</h4>
                        <PracticeSection
                            id="linear-functions-1"
                            problems={[
                                {
                                    prompt: <>Identify the slope and y-intercept of <InlineMath math="y=3x+5" />.</>,
                                    solution: <InlineMath math="m=3,\quad b=5" />,
                                },
                                {
                                    prompt: <>Evaluate <InlineMath math="f(x)=2x-4" /> when <InlineMath math="x=6" />.</>,
                                    solution: <InlineMath math="f(6)=2(6)-4=8" />,
                                },
                                {
                                    prompt: <>Find the equation of a line with slope <InlineMath math="4" /> and y-intercept <InlineMath math="-2" />.</>,
                                    solution: <InlineMath math="y=4x-2" />,
                                },
                                {
                                    prompt: <>Find the y-intercept of <InlineMath math="y=-5x+7" />.</>,
                                    solution: <InlineMath math="b=7,\quad (0,7)" />,
                                },
                                {
                                    prompt: <>Does the point <InlineMath math="(2,7)" /> lie on the line <InlineMath math="y=3x+1" />?</>,
                                    solution: <InlineMath math="3(2)+1=7.\quad \text{Yes.}" />,
                                },
                                {
                                    prompt: <>Find the equation of a line passing through the origin with slope <InlineMath math="-3" />.</>,
                                    solution: <InlineMath math="y=-3x" />,
                                },
                            ]}
                        />
                    </div>
                </section>

                <section id="section8">
                    <h2>Inequalities</h2>

                    <div className="mx-5">
                        <p>
                            An <strong>inequality</strong> compares two expressions
                            using symbols that describe whether one value is less
                            than, greater than, or equal to another value.
                            Unlike equations, inequalities can have multiple
                            solutions.
                        </p>

                        <h4>Inequality Symbols</h4>

                        <table className="table table-bordered text-center">
                            <thead>
                                <tr>
                                    <th>Symbol</th>
                                    <th>Meaning</th>
                                    <th>Example</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><InlineMath math=">" /></td>
                                    <td>Greater than</td>
                                    <td><InlineMath math="x>5" /></td>
                                </tr>
                                <tr>
                                    <td><InlineMath math="<" /></td>
                                    <td>Less than</td>
                                    <td><InlineMath math="x<5" /></td>
                                </tr>
                                <tr>
                                    <td><InlineMath math="\geq" /></td>
                                    <td>Greater than or equal to</td>
                                    <td><InlineMath math="x\geq5" /></td>
                                </tr>
                                <tr>
                                    <td><InlineMath math="\leq" /></td>
                                    <td>Less than or equal to</td>
                                    <td><InlineMath math="x\leq5" /></td>
                                </tr>
                            </tbody>
                        </table>

                        <h4>Solving Inequalities</h4>
                        <p>
                            Inequalities are solved similarly to equations.
                            However, there is one important rule:
                        </p>

                        <p className="text-center">
                            <strong>
                                When multiplying or dividing both sides by a
                                negative number, reverse the inequality symbol.
                            </strong>
                        </p>

                        <h4>Example 1: Solving an Inequality</h4>

                        <p>Solve the following inequality:</p>

                        <div className="text-center my-3">
                            <InlineMath math="2x+4>10" />
                        </div>

                        <p>
                            <strong>Step 1:</strong> Subtract 4 from both sides to isolate the term
                            containing <InlineMath math="x" />.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="2x+4-4>10-4" />
                            <br />
                            <InlineMath math="2x>6" />
                        </div>

                        <p>
                            <strong>Step 2:</strong> Divide both sides by 2 to solve for
                            <InlineMath math="x" />.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\displaystyle \frac{2x}{2}>\frac{6}{2}" />
                            <br />
                            <InlineMath math="x>3" />
                        </div>

                        <p>
                            <strong>Final Answer:</strong> Any value of <InlineMath math="x" />
                            greater than 3 satisfies the inequality.
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="x > 3" />
                        </div>

                        <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                            <strong>Remember:</strong> When adding, subtracting, multiplying, or
                            dividing by a positive number, the inequality sign stays the same.
                        </div>


                        <h4>Example 2: Negative Coefficients</h4>

                        <p>Solve the following inequality:</p>

                        <div className="text-center my-3">
                            <InlineMath math="-3x\leq12" />
                        </div>

                        <p>
                            <strong>Step 1:</strong> Divide both sides by -3 to isolate
                            <InlineMath math="x" />.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\displaystyle \frac{-3x}{-3}\leq\frac{12}{-3}" />
                        </div>

                        <p>
                            <strong>Step 2:</strong> Since we divided by a negative number,
                            we must reverse the inequality sign from <InlineMath math="\leq" /> to <InlineMath math="\geq" />.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="x\geq-4" />
                        </div>

                        <p>
                            <strong>Final Answer:</strong> Any value of <InlineMath math="x" />
                            greater than or equal to -4 satisfies the inequality.
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="x \geq -4" />
                        </div>

                        <div className="alert alert-warning border">
                            <strong>Important Rule:</strong> Whenever you multiply or divide
                            both sides of an inequality by a negative number, you MUST reverse
                            the inequality sign.
                        </div>

                        <p>
                            Notice that the inequality symbol reversed when we
                            divided both sides by -3.
                        </p>

                        <h4>Number Line Representation</h4>
                        <p>
                            Inequalities can also be represented visually on a
                            number line.
                        </p>

                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={120} viewBox={{ x: [-2, 6], y: [-1, 1] }} zoom={false} pan={false}>
                                <Coordinates.Cartesian
                                    yAxis={false}
                                />
                                <Line.Segment
                                    point1={[3, 0]}
                                    point2={[10, 0]}
                                    color="#2563eb"
                                />
                                <Point x={3} y={0} color="#2563eb" />
                            </Mafs>
                        </div>

                        <p className="text-center">
                            <InlineMath math="x\geq3" />
                            {" — "}
                            All values greater than or equal to 3.
                        </p>

                        <h4>Interval Notation</h4>
                        <p>
                            Inequalities can be converted into interval notation:
                        </p>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><InlineMath math="x>2" /> becomes <InlineMath math="(2,\infty)" /></li>
                            <li><InlineMath math="x\geq2" /> becomes <InlineMath math="[2,\infty)" /></li>
                            <li><InlineMath math="x<5" /> becomes <InlineMath math="(-\infty,5)" /></li>
                            <li><InlineMath math="x\leq5" /> becomes <InlineMath math="(-\infty,5]" /></li>
                            <li><InlineMath math="-2<x\leq4" /> becomes <InlineMath math="(-2,4]" /></li>
                        </ul>

                        <p>
                            Remember: Infinity is always represented using
                            parentheses because it cannot be included as an endpoint.
                        </p>

                        <h4>Practice Problems</h4>
                        <PracticeSection
                            id="inequalities-1"
                            problems={[
                                {
                                    prompt: <>Solve: <InlineMath math="x+5>12" /></>,
                                    solution: <InlineMath math="x>7" />,
                                },
                                {
                                    prompt: <>Solve: <InlineMath math="3x-6\leq9" /></>,
                                    solution: <InlineMath math="3x\leq15,\quad x\leq5" />,
                                },
                                {
                                    prompt: <>Solve: <InlineMath math="-2x>8" /></>,
                                    solution: <InlineMath math="x<-4" />,
                                },
                                {
                                    prompt: <>Solve: <InlineMath math="5x+3\geq18" /></>,
                                    solution: <InlineMath math="x\geq3" />,
                                },
                                {
                                    prompt: <>Write <InlineMath math="x<-3" /> in interval notation.</>,
                                    solution: <InlineMath math="(-\infty,-3)" />,
                                },
                                {
                                    prompt: <>Write <InlineMath math="-4\leq x<6" /> in interval notation.</>,
                                    solution: <InlineMath math="[-4,6)" />,
                                },
                                {
                                    prompt: <>Solve: <InlineMath math="-4x+2\leq18" />.</>,
                                    solution: <InlineMath math="-4x\leq16,\quad x\geq-4" />,
                                },
                            ]}
                        />
                    </div>
                </section>

                <section id="section9">
                    <h2>Slope</h2>

                    <div className="mx-5">
                        <p>
                            <strong>Slope</strong> measures the steepness and
                            direction of a line. It describes how much the
                            y-coordinate changes compared to the x-coordinate.
                        </p>

                        <h4>Slope Formula</h4>

                        <div className="text-center my-4">
                            <ScrollMath math="m=\frac{y_2-y_1}{x_2-x_1}" display />
                        </div>

                        <p>
                            Slope is commonly described as <strong>rise over run</strong>.
                        </p>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><strong>Rise:</strong> The vertical change between two points.</li>
                            <li><strong>Run:</strong> The horizontal change between two points.</li>
                            <li><strong>Positive slope:</strong> The line increases from left to right.</li>
                            <li><strong>Negative slope:</strong> The line decreases from left to right.</li>
                            <li><strong>Zero slope:</strong> The line is horizontal.</li>
                            <li><strong>Undefined slope:</strong> The line is vertical.</li>
                        </ul>

                        <h4>Example</h4>
                        <p>
                            Find the slope between the points <InlineMath math="A(1,2)" /> and <InlineMath math="B(4,8)" />.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="m=\frac{8-2}{4-1}" display />
                            <br />
                            <ScrollMath math="m=\frac{6}{3}" display />
                            <br />
                            <InlineMath math="m=2" />
                        </div>

                        <h4>Visual Example</h4>

                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={280} viewBox={{ x: [-1, 6], y: [-1, 10] }} pan={false} >
                                <Coordinates.Cartesian />

                                <Plot.OfX
                                    y={(x) => 2 * x}
                                    color="#2563eb"
                                />

                                {/* Run */}
                                <Line.Segment
                                    point1={[1, 2]}
                                    point2={[4, 2]}
                                    color="#16a34a"
                                />

                                {/* Rise */}
                                <Line.Segment
                                    point1={[4, 2]}
                                    point2={[4, 8]}
                                    color="#16a34a"
                                />

                                <Point x={1} y={2} color="#2563eb" />
                                <Point x={4} y={8} color="#2563eb" />
                            </Mafs>
                        </div>

                        <p className="text-center">
                            Run = 3, Rise = 6, Slope = 2
                        </p>

                        <h4>Types of Slopes</h4>

                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={280} viewBox={{ x: [-5, 5], y: [-5, 5] }} pan={false} >
                                <Coordinates.Cartesian />

                                <Plot.OfX
                                    y={(x) => x}
                                    color="#16a34a"
                                />
                                <Plot.OfX
                                    y={(x) => -x}
                                    color="#dc2626"
                                />
                                <Plot.OfX
                                    y={() => 2}
                                    color="#2563eb"
                                />
                                <Line.Segment
                                    point1={[2, -10]}
                                    point2={[2, 10]}
                                    color="#9333ea"
                                />
                            </Mafs>
                        </div>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><span style={{ color: "#16a34a" }}>Green:</span> Positive slope.</li>
                            <li><span style={{ color: "#dc2626" }}>Red:</span> Negative slope.</li>
                            <li><span style={{ color: "#2563eb" }}>Blue:</span> Zero slope.</li>
                            <li><span style={{ color: "#9333ea" }}>Purple:</span> Undefined slope.</li>
                        </ul>

                        <h4>Practice Problems</h4>
                        <PracticeSection
                            id="slope-1"
                            problems={[
                                {
                                    prompt: <>Find the slope between <InlineMath math="A(1,2)" /> and <InlineMath math="B(3,6)" />.</>,
                                    solution: <ScrollMath math="m=\frac{6-2}{3-1}=\frac{4}{2}=2" />,
                                },
                                {
                                    prompt: <>Find the slope between <InlineMath math="A(2,8)" /> and <InlineMath math="B(6,4)" />.</>,
                                    solution: <ScrollMath math="m=\frac{4-8}{6-2}=\frac{-4}{4}=-1" />,
                                },
                                {
                                    prompt: <>Find the slope between <InlineMath math="A(-2,3)" /> and <InlineMath math="B(4,3)" />.</>,
                                    solution: <ScrollMath math="m=\frac{3-3}{4-(-2)}=0" />,
                                },
                                {
                                    prompt: <>Find the slope between <InlineMath math="A(5,1)" /> and <InlineMath math="B(5,9)" />.</>,
                                    solution: <ScrollMath math="m=\frac{9-1}{5-5}=\text{undefined}" />,
                                },
                                {
                                    prompt: <>Find the slope between <InlineMath math="A(-3,-2)" /> and <InlineMath math="B(1,6)" />.</>,
                                    solution: <ScrollMath math="m=\frac{6-(-2)}{1-(-3)}=\frac{8}{4}=2" />,
                                },
                                {
                                    prompt: <>A line has a slope of <InlineMath math="-3" /> and passes through <InlineMath math="(0,4)" />. Write its equation in slope-intercept form.</>,
                                    solution: <ScrollMath math="y=-3x+4" />,
                                },
                            ]}
                        />
                    </div>
                </section>

                <section id="section10">
                    <h2>Quadratics</h2>

                    <div className="mx-5">
                        <p>
                            A <strong>quadratic function</strong> is a polynomial
                            function whose highest exponent, or degree, is 2. Its graph is
                            called a <strong>parabola</strong>.
                        </p>

                        <h4>Standard Form</h4>

                        <div className="text-center my-4">
                            <InlineMath math="y=ax^2+bx+c" />
                        </div>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><InlineMath math="a" /> - Determines the direction and width of the parabola.</li>
                            <li><InlineMath math="b" /> - Helps determine the location of the vertex.</li>
                            <li><InlineMath math="c" /> - The y-intercept.</li>
                        </ul>

                        <p>
                            If <InlineMath math="a>0" />, the parabola opens upward.
                            If <InlineMath math="a<0" />, it opens downward.
                        </p>

                        <h4>Vertex Form</h4>
                        <div className="text-center my-3">
                            <InlineMath math="y=a(x-h)^2+k" />
                        </div>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><InlineMath math="(h,k)" /> - The vertex of the parabola.</li>
                            <li><InlineMath math="a" /> - Controls its direction and width.</li>
                        </ul>

                        <h4>Example 1: Graphing a Quadratic</h4>

                        <p>Consider the function:</p>

                        <div className="text-center my-3">
                            <InlineMath math="y=x^2-4" />
                        </div>

                        <p>
                            This parabola opens upward and has a vertex at <InlineMath math="(0,-4)" />.
                        </p>

                        <div className="mx-auto" style={{ maxWidth: 500 }}>
                            <Mafs height={280} viewBox={{ x: [-5, 5], y: [-6, 8] }} preserveAspectRatio={false} pan={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX
                                    y={(x) => x * x - 4}
                                    color="#2563eb"
                                />
                                <Point x={0} y={-4} color="#16a34a" />
                                <Point x={-2} y={0} color="#dc2626" />
                                <Point x={2} y={0} color="#dc2626" />
                            </Mafs>
                        </div>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li>Vertex: <InlineMath math="(0,-4)" /></li>
                            <li>Roots: <InlineMath math="x=-2,\quad x=2" /></li>
                            <li>Y-intercept: <InlineMath math="(0,-4)" /></li>
                            <li>Axis of symmetry: <InlineMath math="x=0" /></li>
                        </ul>

                        <h4>Finding the Roots</h4>

                        <p>
                            The roots (or zeros) of a quadratic are the x-values
                            where the graph crosses or touches the x-axis. They
                            can be found by setting the equation equal to zero.

                            There are two ways we can find the zeros, either
                            we draw the <b>graph</b>, like above, or use <b>algebra</b>.
                        </p>

                        <h4>The Quadratic Formula</h4>

                        <p>
                            This formula is the first of many algebraic methods we will cover.
                        </p>

                        <div className="text-center">
                            <ScrollMath math="x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}" display className="my-2" />
                        </div>

                        <p id="discriminant-target">
                            The expression underneath the square root is called
                            the <strong>discriminant</strong>:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\Delta=b^2-4ac" />
                        </div>

                        <ul style={{ lineHeight: 1.8 }}>
                            <li><InlineMath math="\Delta>0" /> - Two distinct real roots.</li>
                            <li><InlineMath math="\Delta=0" /> - One repeated real root.</li>
                            <li><InlineMath math="\Delta<0" /> - No real roots.</li>
                        </ul>

                        <h4>Example 2: Using the Quadratic Formula</h4>

                        <p>Solve using the Quadratic Formula:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x^2+2x-8=0" />
                        </div>

                        <p>Identify the coefficients:</p>

                        <div className="text-center my-3">
                            <InlineMath math="a=1,\quad b=2,\quad c=-8" />
                        </div>

                        <p>Substitute into the formula:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x=\frac{-2\pm\sqrt{2^2-4(1)(-8)}}{2(1)}" display className="my-2" />
                            <br />
                            <br />
                            <InlineMath math="\displaystyle x=\frac{-2\pm\sqrt{36}}{2}" />
                            <br />
                            <br />
                            <InlineMath math="\displaystyle x=\frac{-2\pm6}{2}" />
                            <br />
                            <br />
                            <InlineMath math="x=2,\quad x=-4" />
                        </div>

                        <h4>Practice Problems</h4>

                        <PracticeSection
                            id="quadratics-1"
                            problems={[
                                {
                                    prompt: <>Identify the vertex of <ScrollMath math="y=(x-3)^2+2" />.</>,
                                    solution: <InlineMath math="(3,2)" />,
                                },
                                {
                                    prompt: <>Does <ScrollMath math="y=-2x^2+3x+1" /> open upward or downward?</>,
                                    solution: <>Downward, because <InlineMath math="a=-2<0" />.</>,
                                },
                                {
                                    prompt: <>Find the roots of <ScrollMath math="x^2-9=0" />.</>,
                                    solution: <ScrollMath math="(x-3)(x+3)=0,\quad x=\pm3" />,
                                },
                                {
                                    prompt: <>Factor and solve <ScrollMath math="x^2+5x+6=0" />.</>,
                                    solution: <ScrollMath math="(x+2)(x+3)=0,\quad x=-2,-3" />,
                                },
                                {
                                    prompt: <>Solve using the quadratic formula: <ScrollMath math="x^2-4x+3=0" />.</>,
                                    solution: <ScrollMath math="x=\frac{4\pm\sqrt{16-12}}{2}=3,1" />,
                                },
                                {
                                    prompt: <>Find the discriminant of <ScrollMath math="2x^2+4x+5=0" /> and determine the number of real roots.</>,
                                    solution: <ScrollMath math="\Delta=4^2-4(2)(5)=-24.\quad \text{No real roots.}" />,
                                },
                                {
                                    prompt: <>Find the axis of symmetry of <ScrollMath math="y=x^2-6x+5" />.</>,
                                    solution: <ScrollMath math="x=\frac{-(-6)}{2(1)}=3" />,
                                },
                            ]}
                        />
                    </div>


                    <section id="section10-b" className="mt-2">
                        <h3>Solving Quadratics</h3>

                        <div className="mx-5">
                            <p>
                                For some quadratic equations using the quadratic formula can be an exhaustive algebraic method,
                                we will cover two common algebraic methods that solve this issue. <strong>Factoring</strong> and <strong>Completing the Square</strong>.
                            </p>

                            <hr />

                            <h4>Factoring</h4>

                            <p>
                                Factoring is the process of rewriting a quadratic
                                expression as a product of two or more simpler
                                expressions. Once factored, we can use the
                                <strong> Zero Product Property</strong> to solve
                                for the unknown variable.
                            </p>

                            <h5>The Zero Product Property</h5>

                            <p>
                                If the product of two expressions equals zero,
                                at least one of those expressions must equal zero.
                            </p>

                            <div className="text-center my-3">
                                <ScrollMath math="ab=0\rightarrow a=0\text{ or }b=0" />
                            </div>

                            <h5>Steps for Factoring</h5>

                            <ol style={{ lineHeight: 1.9 }}>
                                <li>Move all terms to one side so the equation equals zero.</li>
                                <li>Find two numbers whose product is <InlineMath math="c" /> and whose sum is <InlineMath math="b" />.</li>
                                <li>Rewrite the quadratic as a product of two binomials.</li>
                                <li>Set each factor equal to zero.</li>
                                <li>Solve for <InlineMath math="x" />.</li>
                            </ol>

                            <div>
                                <h5>Example</h5>
                                <div className="text-center my-3">
                                    <InlineMath math="x^2+2x=8" />
                                </div>

                                <div>
                                    <strong>Step 1:</strong> Subtract 8 on both sides setting the equation equal to 0.
                                    <div className="text-center my-3">
                                        <InlineMath math="x^2+2x-8=0" />
                                    </div>
                                </div>

                                <div>
                                    <strong>Step 2:</strong> Find a two numbers whose product is -8 and their sum is 2.
                                    <div className="text-center my-3">
                                        <InlineMath math="4 \cdot -2 = -8" /><br/>
                                        <InlineMath math="4-2=2" />
                                    </div>
                                </div>

                                <h5>Using FOIL</h5>
                                Now that we have our two numbers what do we do next? Use <b>FOIL</b>, FOIL is, an memory acronym like PEMDAS we will cover in the next step, used to
                                help convert a factored quadratic back into the form:<br/>
                                <InlineMath math="ax^2 + bx + c = 0" /><br/><br/>

                                <div>
                                    <strong>Step 3:</strong> Create two binomials by adding 4 to x in one group and subtracting 2 from x in the other.

                                    <div className="scroll-math alert alert-light border d-inline-block mw-100 overflow-auto">
                                        <strong>Binomials</strong> are just expressions where we have two terms separated by +/- symbols i.e, <br/><br/> <InlineMath math="\displaystyle (x+1), (5-2x), \left(\frac{2}{7}x+9y\right)" />
                                    </div>

                                    <div className="text-center">
                                        <InlineMath math="(x+4), (x-2)" />
                                    </div>
                                </div>

                                <div>
                                    <strong>Step 4:</strong> Set the product of the two binomials equal to 0 and solve for x.

                                    <div className="text-center my-3">
                                        <InlineMath math="(x+4)(x-2) = 0" /><br/>
                                        <BoxedMath math="x = -4, 2" />
                                    </div>
                                </div>

                                <h5>How can I check by binomials?</h5>
                                <div>
                                    <p>
                                        This is where FOIL is useful. By following the acronym, in the list below, if your
                                        binomials are correct you will recreate the original quadratic equation.
                                    </p>

                                    <div className="mb-3">
                                        <InlineMath math="(x+4)(x-2) = 0" />
                                    </div>

                                    <ul>
                                        <li><strong>F</strong>irst: <InlineMath math="x \cdot x = x^2" /></li>
                                        <li><strong>O</strong>uter: <InlineMath math="x \cdot -2 = -2x" /></li>
                                        <li><strong>I</strong>nner: <InlineMath math="4 \cdot x = 4x" /></li>
                                        <li><strong>L</strong>ast: <InlineMath math="4 \cdot -2 = -8" /></li>
                                    </ul>

                                    <p>
                                        Write these products in order of FOIL.
                                    </p>
                                    <div>
                                        <InlineMath math="\displaystyle x^2 -2x + 4x -8 = 0" />
                                    </div>

                                    <p>
                                        Now we combine like-terms (-2x and 4x) and simplify.
                                    </p>
                                    <div>
                                        <ScrollMath math="x^2 -2x + 4x -8 = x^2 + 2x -8" />
                                    </div>
                                </div>
                            
                            </div>

                            <div className="mt-4">
                                <h5>Factoring with a Negative Coefficient</h5>
                                <div className="text-center my-3">
                                    <p>Some quadratic equations will have <InlineMath math="a \ne 1"/> and may be negative. Lets look at a few examples of this.</p>
                                    <InlineMath math="x^2+2x=8" />
                                </div>

                                <h6>Example 1: Leading Coefficient Greater Than 1</h6>

                                    <p>Solve the following equation:</p>

                                    <div className="text-center my-3">
                                        <InlineMath math="2x^2+7x+3=0" />
                                    </div>

                                    <p>
                                        <strong>Step 1:</strong> Identify the coefficients and multiply
                                        the leading coefficient by the constant.
                                    </p>

                                    <div className="text-center my-3">
                                        <InlineMath math="a=2,\quad b=7,\quad c=3" />
                                        <br />
                                        <InlineMath math="a \cdot c=2(3)=6" />
                                    </div>

                                    <p>
                                        <strong>Step 2:</strong> Find two numbers that multiply to 6
                                        and add to 7. Those numbers are 6 and 1.
                                    </p>

                                    <div className="text-center my-3">
                                        <InlineMath math="6(1)=6 \qquad 6+1=7" />
                                    </div>

                                    <p>
                                        <strong>Step 3:</strong> Review FOIL using 6 and 1.
                                    </p>

                                    <div className="text-center my-3">
                                        <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                                            <strong>Notice:</strong> 7x = Outter + Inner, you used the outter terms a & c to compute 6.
                                            Therefor you have 7x = 6x + Inner, where Inner is z times x.
                                        </div>
                                    </div>

                                    <p>By applying FOIL your binomials will look like the following</p>
                                    <div className="text-center my-3">
                                        <InlineMath math="(2x + z)(x + 3)" />
                                    </div>

                                    <p>
                                        <strong>Step 4:</strong> Solve for z, find the value for Inner.
                                    </p>

                                    <div className="text-center my-3">
                                        <ScrollMath math="7 = 6 + z \rightarrow 7-6 = z \rightarrow (2x + 1)(x + 3)" />
                                    </div>

                                    <p>
                                        <strong>Step 5:</strong> Set each factor equal to zero and solve.
                                    </p>

                                    <div className="text-center my-3">
                                        <InlineMath math="2x+1=0 \qquad x+3=0" />
                                        <br />
                                        <InlineMath math="\displaystyle x=-\frac{1}{2} \qquad x=-3" />
                                    </div>

                                    <p><strong>Final Answer:</strong></p>

                                    <div className="text-center my-3">
                                        <BoxedMath math="\displaystyle x=-\frac{1}{2},\ -3" />
                                    </div>

                                    <hr />

                                    <h6>Example 2: Negative Leading Coefficient</h6>

                                    <p>Solve the following equation:</p>

                                    <div className="text-center my-3">
                                        <InlineMath math="-2x^2+5x+3=0" />
                                    </div>

                                    <p>
                                        <strong>Step 1:</strong> Identify the coefficients and multiply
                                        the leading coefficient by the constant.
                                    </p>

                                    <div className="text-center my-3">
                                        <InlineMath math="a=-2,\quad b=5,\quad c=3" />
                                        <br />
                                        <InlineMath math="a \cdot c=(-2)(3)=-6" />
                                    </div>

                                    <p>
                                        <strong>Step 2:</strong> Find two numbers that multiply to -6
                                        and add to 5. Those numbers are 6 and -1.
                                    </p>

                                    <div className="text-center my-3">
                                        <InlineMath math="6(-1)=-6" /><br/>
                                        <InlineMath math="6+(-1)=5" />
                                    </div>

                                    <p>
                                        <strong>Step 3:</strong> Review FOIL using 6 and -1.
                                    </p>

                                    <div className="text-center my-3">
                                        <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                                            <strong>Notice:</strong> 5x = Outter + Inner, you used the outter terms a & c to compute -6.
                                            Therefor you have 5x = 6x - Inner, where inner is z times x. Pay attention to the signs!
                                        </div>
                                    </div>

                                    <p>By applying FOIL your binomials will look like the following</p>
                                    <div className="text-center my-3">
                                        <InlineMath math="(2x + z)(-x + 3)" />

                                        <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                                            <strong>Notice:</strong> Pay attention to the signs when choosing your binomials. The signs determine whether the terms multiply and add to the correct coefficients when you FOIL.
                                        </div>
                                    </div>

                                    <p>
                                        <strong>Step 4:</strong> Solve for z, find the value for Inner.
                                    </p>

                                    <div className="text-center my-3">
                                        <ScrollMath math="5 = 6 - z \rightarrow z = 1" /><br/>
                                        <InlineMath math="(2x + 1)(-x + 3)" />
                                    </div>

                                    <p>
                                        <strong>Step 5:</strong> Set each factor equal to zero and solve.
                                    </p>

                                    <div className="text-center my-3">
                                        <InlineMath math="2x+1=0 \qquad -x+3=0" />
                                        <br />
                                        <BoxedMath math="\displaystyle x=-\frac{1}{2} \qquad x=3" />
                                    </div>

                                    <p><strong>Final Answer:</strong></p>

                                    <div className="text-center my-3">
                                        <InlineMath math="\displaystyle x=-\frac{1}{2},\ 3" />
                                    </div>
                            </div>

                            <PracticeSection
                                id="quadratic-factoring-1"
                                problems={[
                                    {
                                        prompt: <>Solve by factoring: <ScrollMath math="x^2+7x+12=0" /></>,
                                        solution: <ScrollMath math="(x+3)(x+4)=0,\quad x=-3,-4" />,
                                    },
                                    {
                                        prompt: <>Solve by factoring: <ScrollMath math="x^2-9=0" /></>,
                                        solution: <ScrollMath math="(x-3)(x+3)=0,\quad x=3,-3" />,
                                    },
                                    {
                                        prompt: <>Solve by factoring: <ScrollMath math="x^2-2x-15=0" /></>,
                                        solution: <ScrollMath math="(x-5)(x+3)=0,\quad x=5,-3" />,
                                    },
                                    {
                                        prompt: <>Solve by factoring: <ScrollMath math="2x^2+9x+4=0" /></>,
                                        solution: <ScrollMath math="(2x+1)(x+4)=0,\quad x=-\frac12,-4" />,
                                    },
                                    {
                                        prompt: <>Solve by factoring: <ScrollMath math="3x^2-12x=0" /></>,
                                        solution: <ScrollMath math="3x(x-4)=0,\quad x=0,4" />,
                                    },
                                ]}
                            />

                            <hr />

                            <h4>Completing the Square</h4>

                            <p>
                                Completing the square is a method of solving quadratic
                                equations by rewriting them as a perfect square
                                trinomial.
                            </p>

                            <p>
                                A general squared binomial solution tends to follow:
                            </p>

                            <div className="text-center my-3">
                                <ScrollMath math="x^2 + bx + \left(\frac{b}{2}\right)^2 = c + \left(\frac{b}{2}\right)^2" display />
                                <p>Keep in mind that the following must always be true: <InlineMath math="a=1 \text{ and } b,c \in \mathbb{R}"/></p>
                            </div>

                            <h5>Steps for Completing the Square</h5>

                            <ol style={{ lineHeight: 1.9 }}>
                                <li>Move the constant term to the opposite side.</li>
                                <li>Make sure the coefficient of <InlineMath math="x^2" /> is 1 by dividing if necessary.</li>
                                <li>Take half of the coefficient <InlineMath math="\left(b\right)" /> of <InlineMath math="x" />.</li>
                                <li>Square that value.</li>
                                <li>Add the result to both sides of the equation.</li>
                                <li>Factor the perfect square trinomial.</li>
                                <li>Take the square root of both sides and solve.</li>
                            </ol>

                            <h5>Example 1</h5>

                            <p>Solve the following equation:</p>

                            <div className="text-center my-3">
                                <InlineMath math="x^2+6x+5=0" />
                            </div>

                            <p>
                                <strong>Step 1:</strong> Move the constant to the other side:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="x^2+6x=-5" />
                            </div>

                            <p>
                                <strong>Step 2:</strong> Take half of the coefficient of <InlineMath math="x" /> and square it:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="\displaystyle \left(\frac{6}{2}\right)^2=9" />
                            </div>

                            <p><strong>Step 3:</strong> Add 9 to both sides and factor the Left-Hand-Side:</p>

                            <div className="text-center my-3">
                                <InlineMath math="x^2+6x+9=-5+9" />
                                <br />
                                <InlineMath math="(x+3)^2=4" />
                            </div>

                            <p><strong>Step 4:</strong> Take the square root of both sides:</p>

                            <div className="text-center my-3">
                                <InlineMath math="x+3=\pm\sqrt{4}" />
                                <br />
                                <InlineMath math="x+3=\pm2" />
                                <br />
                                <InlineMath math="x=-3\pm2" />
                                <br />

                                <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                                    <strong>Remember:</strong> A positive number always has both a positive and a negative square root i.e, <InlineMath math="x^2 = 9, x = \pm3" />.
                                </div>
                            </div>

                            <p>
                                Therefore, the solutions are <InlineMath math="x=-1" /> and <InlineMath math="x=-5" />.
                            </p>

                            <h5>Example 2: When the Leading Coefficient Is Not 1</h5>

                            <p>Solve:</p>

                            <div className="text-center my-3">
                                <InlineMath math="2x^2+8x+6=0" />
                            </div>

                            <p><strong>Step 1:</strong> Divide every term by 2:</p>

                            <div className="text-center my-3">
                                <InlineMath math="x^2+4x+3=0" />
                            </div>

                            <p><strong>Step 2:</strong> Rearrange the terms, moving 3 to the Right-Hand-Side:</p>
                            <div className="text-center my-3">
                                <InlineMath math="x^2+4x=-3" /><br/>
                                <i>Notice that <InlineMath math="c=-3" /></i>
                            </div>

                            <p><strong>Step 3:</strong> Take half of 4 and square it:</p>

                            <div className="text-center my-3">
                                <InlineMath math="\displaystyle \left(\frac{4}{2}\right)^2=4" />
                            </div>

                            <p><strong>Step 4:</strong> Add 4 to both sides and factor the Left-Hand-Side:</p>

                            <div className="text-center my-3">
                                <InlineMath math="x^2+4x+4=1" />
                                <br />
                                <InlineMath math="(x+2)^2=1" />
                            </div>

                            <p><strong>Step 5:</strong> Take the square root of both sides and solve for x:</p>

                            <div className="text-center my-3">
                                <InlineMath math="x+2=\pm1" />
                                <br />
                                <InlineMath math="x=-2\pm1" />
                            </div>

                            <p>
                                The solutions are <InlineMath math="x=-1" /> and <InlineMath math="x=-3" />.
                            </p>

                            <h5>Practice: Completing the Square</h5>

                            <PracticeSection
                                id="quadratic-completing-square-1"
                                problems={[
                                    {
                                        prompt: <>Solve by completing the square: <ScrollMath math="x^2+4x+3=0" /></>,
                                        solution: <ScrollMath math="(x+2)^2=1,\quad x=-1,-3" />,
                                    },
                                    {
                                        prompt: <>Solve by completing the square: <ScrollMath math="x^2+8x+7=0" /></>,
                                        solution: <ScrollMath math="(x+4)^2=9,\quad x=-1,-7" />,
                                    },
                                    {
                                        prompt: <>Solve by completing the square: <ScrollMath math="x^2-6x+5=0" /></>,
                                        solution: <ScrollMath math="(x-3)^2=4,\quad x=1,5" />,
                                    },
                                    {
                                        prompt: <>Solve by completing the square: <ScrollMath math="x^2+2x-7=0" /></>,
                                        solution: <ScrollMath math="(x+1)^2=8,\quad x=-1\pm2\sqrt{2}" />,
                                    },
                                    {
                                        prompt: <>Solve by completing the square: <ScrollMath math="2x^2+4x-6=0" /></>,
                                        solution: <ScrollMath math="(x+1)^2=4,\quad x=1,-3" />,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                </section>

                <section id="section11">
                    <h2>Complex Numbers</h2>

                    <div className="mx-5">
                        <p>
                            Complex numbers take the form <InlineMath math="Z = a + bi \text{ where } a,b \in \mathbb{R}" />.
                            Where <InlineMath math="\mathbb{R}" /> is the set of Real-Numbers; these include integers and decimal numbers, such as <InlineMath math="\pi, e" />.
                        </p>
                        <hr />

                        <h4>Properties of Complex Numbers</h4>
                        <div className="table-responsive mb-3">
                            <table className="table table-bordered text-center align-middle mb-0">
                                <thead>
                                    <tr>
                                        <th>Power</th>
                                        <th>Calculation</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>1</td><td><ScrollMath math="i = \sqrt{-1}" /></td></tr>
                                    <tr><td>2</td><td><ScrollMath math="i^2 = -1" /></td></tr>
                                    <tr><td>3</td><td><ScrollMath math="i^3 = i^2 \cdot i = -i" /></td></tr>
                                    <tr><td>4</td><td><ScrollMath math="i^4 = i^2 \cdot i^2 = 1" /></td></tr>
                                    <tr><td>5</td><td><ScrollMath math="i^5 = i^4 \cdot i = i" /></td></tr>
                                </tbody>
                            </table>
                        </div>

                        <h4>Addition & Subtraction of Complex Numbers</h4>
                        <div className="text-center my-3">
                            <ScrollMath math="(a + bi) + (c + di) =" /><br />
                            <ScrollMath math="a + bi + c + di = a + c + bi + di =" /><br />
                            <ScrollMath math="a + c + bi + di =" /><br />
                            <BoxedMath math="a + c + (b + d)i"/> .
                            <br />
                            <br />
                            <ScrollMath math="(a + bi) - (c + di) = (a - c) + (b - d)i" /> .
                        </div>

                        <h4>Product of Complex Numbers</h4>
                        <div>
                            <div className="text-center my-3">
                                <ScrollMath math="(a + bi) \cdot (c + di) = a(c + di) + bi(c + di)" /> .<br />
                            </div>
                            
                            <h5>Example</h5>
                            <div className="text-center my-3">
                                Solve for <InlineMath math="(2 + 3i) \cdot (5 - i)" />.
                            </div>

                            <p>
                                Distribute <InlineMath math="(5 - i)" /> into <InlineMath math="(2 + 3i)" /> then simplify:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="2(5 - i) + 3i(5 - i) =" /><br />
                                <InlineMath math="10 - 2i + 15i - 3i^2 =" /><br />
                                <InlineMath math="10 - 2i + 15i - 3(-1) =" /><br />
                                <BoxedMath math="13 + 13i"/>
                            </div>
                        </div>

                        <h4>Division of Complex Numbers</h4>
                        <div>
                            <h5>Example</h5>
                            <div className="text-center my-3">
                                Solve for <InlineMath math="\displaystyle \frac{2}{3-i}" />.
                            </div>

                            <p>
                                <strong>Step 1:</strong> Multiply the top & bottom of the fraction with the conjucate of the denominator:
                            </p>

                            <div className="text-center my-3">
                                <ScrollMath math="\displaystyle \frac{2}{3-i} \cdot \frac{3+i}{3+i} = \frac{6+2i}{(3-i)(3+i)}" /><br />
                                <i>We do this because it is improper to have radicals or imaginary numbers in the denominator.</i>
                            </div>

                            <p>
                                <strong>Step 2:</strong> Simplify:
                            </p>

                            <div className="text-center my-3">
                                <ScrollMath math="\displaystyle \frac{6+2i}{(3-i)(3+i)} = \frac{6+2i}{9 - i^2} = \frac{6+2i}{9 - (-1)} = \frac{6+2i}{10}" display /><br />
                            </div>
                            
                            <p>
                                <strong>Step 3:</strong> Break down the fraction:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="\displaystyle \frac{6+2i}{10} =" /><br /><br />
                                <InlineMath math="\displaystyle \frac{6}{10} + \frac{2i}{10} =" /><br /><br />
                                <InlineMath math="\displaystyle \frac{3}{5} + \frac{i}{5} =" /><br /><br />
                                <BoxedMath math="\displaystyle \frac{3}{5} + \frac{1}{5}i"/><br /><br />
                                <i>Remember we want to format the Complex Number in the form <InlineMath math="a + bi" /></i>
                            </div>
                        </div>

                        <h4>Complex Numbers in Quadratics</h4>
                        <div>
                            <p>
                                Sometimes when solving a quadratic equation the <CrossRef content="discriminant" target="discriminant-target" /> can
                                be a negative number, before this section we could not find these solutions. Using Complex Numbers we now can find these
                                solutions.
                            </p>

                            <div className="table-responsive">
                                <table className="table table-bordered text-center align-middle mb-0">
                                    <thead>
                                        <tr>
                                            <th className="text-nowrap">
                                                Discriminant (<InlineMath math="\Delta=b^2-4ac" />)
                                            </th>
                                            <th className="text-nowrap"># of Solutions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><InlineMath math="\Delta > 0" /></td>
                                            <td className="text-nowrap">2 Real</td>
                                        </tr>
                                        <tr>
                                            <td><InlineMath math="\Delta < 0" /></td>
                                            <td className="text-nowrap">2 Complex</td>
                                        </tr>
                                        <tr>
                                            <td><InlineMath math="\Delta = 0" /></td>
                                            <td className="text-nowrap">1 Real</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <h5>Example</h5>
                            <div className="text-center my-3">
                                Find the solutions for <ScrollMath math="x^2 + x + 1" />.
                            </div>

                            <p>
                                <strong>Step 1:</strong> Identify the terms:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="\displaystyle a = b = c = 1" /><br />
                            </div>

                            <p>
                                <strong>Step 2:</strong> Substitute variables in the quadratic formula:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="\displaystyle \Delta=(1)^2-4(1)(1) = -3" />
                                <br />
                                <br />
                                <InlineMath math="\displaystyle x=\frac{-1\pm\sqrt{-3}}{2}" /><br />
                            </div>

                            <p>
                                <strong>Step 3:</strong> Simplify the Radical:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="\displaystyle \sqrt{-3} = \sqrt{-1} \cdot \sqrt{3} = i\sqrt{3}" /><br /><br />
                                <ScrollMath math="\displaystyle x = \frac{-1\pm\sqrt{-3}}{2} = \frac{-1}{2} \pm \frac{\sqrt{3}}{2}i" /><br /><br />
                                <ScrollMath math="\displaystyle \frac{-1}{2} \pm \frac{\sqrt{3}}{2}i \rightarrow \text{ 2 Complex Solutions}" /><br /><br />
                            </div>
                        </div>

                        <PracticeSection
                            id="complex-numbers-1"
                            problems={[
                                {
                                    prompt: <>Simplify: <InlineMath math="i^{23}" /></>,
                                    solution: <ScrollMath math="i^{23}=i^{20}i^3=(i^4)^5 \cdot i^3=-i" />,
                                },
                                {
                                    prompt: <>Simplify: <InlineMath math="(4+3i)+(2-7i)" /></>,
                                    solution: <ScrollMath math="6-4i" />,
                                },
                                {
                                    prompt: <>Simplify: <InlineMath math="(8+5i)-(3-2i)" /></>,
                                    solution: <ScrollMath math="5+7i" />,
                                },
                                {
                                    prompt: <>Multiply: <InlineMath math="(3+2i)(4-5i)" /></>,
                                    solution: <ScrollMath math="12-15i+8i-10i^2=22-7i" />,
                                },
                                {
                                    prompt: <>Multiply: <InlineMath math="(2-3i)(2+3i)" /></>,
                                    solution: <ScrollMath math="4-9i^2=13" />,
                                },
                                {
                                    prompt: <>Divide and express in standard form: <ScrollMath math="\frac{4}{2+i}" /></>,
                                    solution: <ScrollMath math="\displaystyle \frac{4(2-i)}{(2+i)(2-i)}=\frac{8-4i}{5}=\frac{8}{5}-\frac{4}{5}i" />,
                                },
                                {
                                    prompt: <>Divide and express in standard form: <ScrollMath math="\frac{3+i}{1-2i}" /></>,
                                    solution: <ScrollMath math="\displaystyle \frac{(3+i)(1+2i)}{(1-2i)(1+2i)}=\frac{1+7i}{5}=\frac{1}{5}+\frac{7}{5}i" />,
                                },
                                {
                                    prompt: <>Solve using complex numbers: <InlineMath math="x^2+4=0" /></>,
                                    solution: <ScrollMath math="x^2=-4\rightarrow x=\pm 2i" />,
                                },
                                {
                                    prompt: <>Solve using the quadratic formula: <InlineMath math="x^2-2x+5=0" /></>,
                                    solution: <ScrollMath math="\Delta=4-20=-16,\quad x=1\pm 2i" />,
                                },
                                {
                                    prompt: <>How many real or complex solutions does <InlineMath math="2x^2+2x+5=0" /> have?</>,
                                    solution: <ScrollMath math="\Delta=4-40=-36<0,\quad \text{2 complex solutions}" />,
                                },
                            ]}
                        />
                    </div>
                </section>


                {/*
                    <section id="section#">
                        <h2>Name</h2>
                    </section>
                 */}
            </div>
        </>
    );
}