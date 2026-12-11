
import { Coordinates, labelPi, Line, Mafs, Plot } from "mafs";
import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Angles and Their Measurements",
        subsections: [
            { id: "section1-1", title: "Degrees, Minutes, and Seconds" },
            { id: "section1-2", title: "Converting Degrees and DMS" },
            { id: "section1-3", title: "Degrees and Radians" },
            { id: "section1-4", title: "Arc Length" },
            { id: "section1-5", title: "Nautical Miles" },
        ],
    },
    {
        id: "section2",
        title: "Trigonometric Functions of Acute Angles",
        subsections: [
            { id: "section2-1", title: "Right Triangles" },
            { id: "section2-2", title: "The Six Trigonometric Functions" },
            { id: "section2-3", title: "Special Right Triangles" },
            { id: "section2-4", title: "Solving Right Triangles" },
        ],
    },
    {
        id: "section3",
        title: "Trigonometry Extended: The Circular Functions",
        subsections: [
            { id: "section3-1", title: "Initial and Terminal Sides" },
            { id: "section3-2", title: "Positive, Negative, and Coterminal Angles" },
            { id: "section3-3", title: "Trigonometric Functions in the Coordinate Plane" },
            { id: "section3-4", title: "Reference Angles and Reference Triangles" },
            { id: "section3-5", title: "Evaluating Trigonometric Functions Without a Calculator" },
            { id: "section3-6", title: "Quadrantal Angles and the Unit Circle" },
            { id: "section3-7", title: "Trigonometric Functions of Real Numbers" },
            { id: "section3-8", title: "Periodic Functions" },
            { id: "section3-9", title: "The 16-Point Circle" },
        ],
    },
    {
        id: "section4",
        title: "Graphs of Sine and Cosine: Sinusoids",
        subsections: [
            { id: "section4-1", title: "Sinusoids and Their Attributes" },
            { id: "section4-2", title: "Stretches, Periods, and Frequencies" },
            { id: "section4-3", title: "Graphs of Sine and Cosine" },
            { id: "section4-4", title: "Transforming Sinusoids" },
        ],
    },
    {
        id: "section5",
        title: "Graphs of Tangent, Cotangent, Secant, and Cosecant",
        subsections: [
            { id: "section5-1", title: "Tangent and Cotangent Functions" },
            { id: "section5-2", title: "Secant and Cosecant Functions" },
            { id: "section5-3", title: "Even and Odd Trigonometric Functions" },
            { id: "section5-4", title: "Analyzing Trigonometric Graphs" },
        ],
    },
    {
        id: "section6",
        title: "Inverse Trigonometric Functions",
        subsections: [
            { id: "section6-1", title: "Inverse Sine, Cosine, and Tangent" },
            { id: "section6-2", title: "Evaluating Inverse Trigonometric Functions" },
            { id: "section6-3", title: "Graphs and Properties of Inverse Functions" },
            { id: "section6-4", title: "Composing Trigonometric and Inverse Functions" },
        ],
    },
    {
        id: "section7",
        title: "Solving Problems with Trigonometry",
        subsections: [
            { id: "section7-1", title: "Angles of Elevation and Depression" },
            { id: "section7-2", title: "Simple Harmonic Motion" },
        ],
    },
];

export default function TrigFuncs() {
    return (
        <>
            <h1>Trigonometric Functions</h1>
            <p className="text-muted">
                In this section we will take a look into general aspects of Trigonometry.
                We will explore degrees, the six main Trigonometry functions, their graphs,
                and inverses.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* SECTION 1 */}
                <section id="section1" className="mt-2">
                    <h2>Angles and Their Measurements</h2>

                    <div id="section1-1" className="mx-5">
                        <h3>Degrees, Minutes, and Seconds</h3>
                        <p>
                            Degrees can be divided into smaller units called minutes and seconds.
                            One degree contains 60 minutes, and one minute contains 60 seconds.
                        </p>
                        <ScrollMath math="1^\circ=60'=3600'', 1'=60''" display />
                        <p>
                            This notation is called degrees, minutes, and seconds (DMS). For
                            example, an angle of 25 degrees, 30 minutes, and 15 seconds is
                            written as <InlineMath math="25^\circ 30' 15''" />.
                        </p>
                    </div>

                    <div id="section1-2" className="mx-5">
                        <h3>Converting Degrees and DMS</h3>
                        <p>
                            To convert DMS to decimal degrees, divide the minutes by 60 and
                            the seconds by 3600, then add the results to the degrees.
                        </p>
                        <ScrollMath math="D+\frac{M}{60}+\frac{S}{3600}" display />
                        <p>
                            To convert decimal degrees to DMS, keep the whole-number degrees.
                            Multiply the decimal portion by 60 to get minutes. Multiply the
                            remaining decimal portion by 60 again to get seconds.
                        </p>
                        <p>Example:</p>
                        <ScrollMath math="32^\circ 15' 30''=32+\frac{15}{60}+\frac{30}{3600}=32.2583^\circ" display />
                    </div>

                    <div id="section1-3" className="mx-5">
                        <h3>Degrees and Radians</h3>
                        <p>
                            Degrees and radians are two ways to measure angles. A full
                            revolution is 360 degrees or <InlineMath math="2\pi" /> radians.
                        </p>
                        <ScrollMath math="180^\circ=\pi\text{ radians}" display />
                        <p>To convert degrees to radians, multiply by:</p>
                        <ScrollMath math="\frac{\pi}{180}" display />
                        <p>To convert radians to degrees, multiply by:</p>
                        <ScrollMath math="\frac{180}{\pi}" display />
                        <p>Examples:</p>
                        <ScrollMath math="60^\circ\cdot\frac{\pi}{180}=\frac{\pi}{3}" display />
                        <ScrollMath math="\frac{3\pi}{4}\cdot\frac{180}{\pi}=135^\circ" display />
                    </div>

                    <div id="section1-4" className="mx-5">
                        <h3>Arc Length</h3>
                        <p>
                            Arc length measures the distance along a portion of a circle's
                            circumference. The radius and central angle determine the length.
                        </p>
                        <p>When the angle is measured in radians:</p>
                        <BoxedMath math="s=r\theta" />
                        <p>
                            When the angle is measured in degrees, convert the angle to
                            radians first, or use:
                        </p>
                        <BoxedMath math="\displaystyle s=\frac{\theta}{360}\cdot 2\pi r" />
                        <p>
                            Here, <InlineMath math="r" /> is the radius and <InlineMath math="\theta" /> is the central angle.
                        </p>
                        <p>Example: Find the arc length of a circle with radius 6 and an angle of 60°.</p>
                        <ScrollMath math="s=6\left(\frac{\pi}{3}\right)=2\pi" display />
                    </div>

                    <div id="section1-5" className="mx-5">
                        <h3>Nautical Miles</h3>
                        <p>
                            A nautical mile is based on the Earth's geometry. One nautical
                            mile corresponds approximately to one minute of latitude along
                            a meridian. Since a degree contains 60 minutes, one degree of
                            latitude is approximately 60 nautical miles.
                        </p>
                        <ScrollMath math="1^\circ\text{ of latitude}\approx60\text{ nautical miles}" display />
                        <p>
                            For example, a difference of 3 degrees of latitude represents
                            approximately 180 nautical miles.
                        </p>
                        <p>
                            This conversion is useful for navigation. It applies to distances
                            measured north or south along a meridian; distances east or west
                            depend on latitude.
                        </p>
                    </div>

                    <PracticeSection
                        id="trig-angles-practice"
                        problems={[
                            {
                                prompt: <>Convert <InlineMath math="42^\circ 18' 36''" /> to decimal degrees.</>,
                                solution: <><ScrollMath math="42+\frac{18}{60}+\frac{36}{3600}=42.31^\circ" display /><BoxedMath math="42.31^\circ" /></>,
                            },
                            {
                                prompt: <>Convert <InlineMath math="73.625^\circ" /> to DMS.</>,
                                solution: <><ScrollMath math="0.625(60)=37.5'" display /><ScrollMath math="0.5(60)=30''" display /><BoxedMath math="73^\circ 37' 30''" /></>,
                            },
                            {
                                prompt: <>Convert <InlineMath math="225^\circ" /> to radians.</>,
                                solution: <><ScrollMath math="225\cdot\frac{\pi}{180}=\frac{5\pi}{4}" display /><BoxedMath math="\frac{5\pi}{4}" /></>,
                            },
                            {
                                prompt: <>Convert <InlineMath math="\displaystyle \frac{7\pi}{6}" /> radians to degrees.</>,
                                solution: <><ScrollMath math="\frac{7\pi}{6}\cdot\frac{180}{\pi}=210^\circ" display /><BoxedMath math="210^\circ" /></>,
                            },
                            {
                                prompt: <>Find the arc length of a circle with radius 8 and central angle <InlineMath math="\displaystyle \frac{3\pi}{4}" />.</>,
                                solution: <><ScrollMath math="s=8\left(\frac{3\pi}{4}\right)=6\pi" display /><BoxedMath math="6\pi" /></>,
                            },
                            {
                                prompt: <>Approximately how many nautical miles are represented by 4.5 degrees of latitude?</>,
                                solution: <><ScrollMath math="4.5(60)=270" display /><BoxedMath math="270\text{ nautical miles}" /></>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 2 */}
                <section id="section2" className="mt-2">
                    <h2>Trigonometric Functions of Acute Angles</h2>

                    <div id="section2-1" className="mx-5">
                        <h3>Right Triangles</h3>
                        <p>
                            A right triangle is a triangle containing one 90-degree angle.
                            The side opposite the right angle is the hypotenuse, and it is
                            always the longest side.
                        </p>
                        <p>
                            When working with an acute angle, the other two sides are named
                            relative to that angle:
                        </p>
                        <ul>
                            <li><strong>Opposite:</strong> the side across from the angle.</li>
                            <li><strong>Adjacent:</strong> the side next to the angle, excluding the hypotenuse.</li>
                            <li><strong>Hypotenuse:</strong> the side across from the right angle.</li>
                        </ul>
                        <p>
                            The Pythagorean Theorem relates the sides of a right triangle:
                        </p>
                        <BoxedMath math="a^2+b^2=c^2" />
                    </div>

                    <div id="section2-2" className="mx-5 my-3">
                        <h3>The Six Trigonometric Functions</h3>
                        <p>
                            The six trigonometric functions describe relationships between
                            an acute angle and the sides of a right triangle. A useful way
                            to remember the first three is SOH-CAH-TOA.
                        </p>
                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Definition</th>
                                        <th>Reciprocal</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>Sine</td><td><ScrollMath math="\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}}" display /></td><td>Cosecant</td></tr>
                                    <tr><td>Cosine</td><td><ScrollMath math="\cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}}" display /></td><td>Secant</td></tr>
                                    <tr><td>Tangent</td><td><ScrollMath math="\tan\theta=\frac{\text{opposite}}{\text{adjacent}}" display /></td><td>Cotangent</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p>The reciprocal functions are:</p>
                        <ScrollMath math="\csc\theta=\frac{1}{\sin\theta},\quad \sec\theta=\frac{1}{\cos\theta},\quad \cot\theta=\frac{1}{\tan\theta}" display />
                    </div>

                    <div id="section2-3" className="mx-5">
                        <h3>Special Right Triangles</h3>
                        <p>
                            Two right triangles appear frequently in trigonometry. Knowing
                            their side ratios makes it possible to evaluate many
                            trigonometric functions without a calculator.
                        </p>
                        
                        <div className="row g-4 mt-3">
                            {/* 45-45-90 TRIANGLE */}
                            <div className="col-md-6 text-center">
                                <h4>45-45-90 Triangle</h4>

                                <svg viewBox="0 0 300 240" className="w-100" style={{ maxHeight: "260px" }}>
                                    {/* Triangle */}
                                    <polygon
                                        points="45,190 45,40 195,190"
                                        fill="rgba(13, 110, 253, 0.10)"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                    />

                                    {/* Right angle marker */}
                                    <path
                                        d="M 45,170 L 65,170 L 65,190"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />

                                    {/* Angle labels */}
                                    <text x="72" y="178" fontSize="14" fill="currentColor"></text>
                                    <text x="150" y="185" fontSize="14" fill="currentColor">45°</text>
                                    <text x="50" y="87" fontSize="14" fill="currentColor">45°</text>

                                    {/* Side labels */}
                                    <text x="22" y="120" fontSize="16" fill="#0d6efd" textAnchor="middle">a</text>
                                    <text x="120" y="212" fontSize="16" fill="#0d6efd" textAnchor="middle">a</text>
                                    <text x="130" y="100" fontSize="16" fill="#0d6efd" textAnchor="middle">a√2</text>
                                </svg>
                            </div>

                            {/* 30-60-90 TRIANGLE */}
                            <div className="col-md-6 text-center">
                                <h4>30-60-90 Triangle</h4>

                                <svg viewBox="0 0 340 240" className="w-100" style={{ maxHeight: "260px" }}>
                                    {/* Triangle */}
                                    <polygon
                                        points="35,190 35,40 295,190"
                                        fill="rgba(13, 110, 253, 0.10)"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                    />

                                    {/* Right angle marker */}
                                    <path
                                        d="M 35,170 L 55,170 L 55,190"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                    />

                                    {/* Angle labels */}
                                    <text x="63" y="177" fontSize="14" fill="currentColor"></text>
                                    <text x="242" y="185" fontSize="14" fill="currentColor">30°</text>
                                    <text x="40" y="75" fontSize="14" fill="currentColor">60°</text>

                                    {/* Side labels */}
                                    <text x="17" y="120" fontSize="16" fill="#0d6efd" textAnchor="middle">a√3</text>
                                    <text x="165" y="212" fontSize="16" fill="#0d6efd" textAnchor="middle">a</text>
                                    <text x="180" y="100" fontSize="16" fill="#0d6efd" textAnchor="middle">2a</text>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div id="section2-4" className="mx-5 my-3">
                        <h3>Solving Right Triangles</h3>
                        <p>
                            Solving a right triangle means finding all missing side lengths
                            and angle measures. Use the Pythagorean Theorem when two sides
                            are known, or use a trigonometric ratio when an angle and a side
                            are known.
                        </p>
                        <p>Example: A right triangle has an angle of 35° and a hypotenuse of 10. Find the opposite side.</p>
                        <ScrollMath math="\sin(35^\circ)=\frac{x}{10}" display />
                        <ScrollMath math="x=10\sin(35^\circ)\approx5.74" display />
                        <p>
                            The two acute angles of a right triangle are complementary,
                            meaning their measures add to 90°.
                        </p>
                        <BoxedMath math="\alpha+\beta=90^\circ" />
                    </div>

                    <PracticeSection
                        id="trig-right-triangles-practice"
                        problems={[
                            {
                                prompt: <>A right triangle has legs 6 and 8. Find its hypotenuse.</>,
                                solution: <><ScrollMath math="c^2=6^2+8^2=100\quad" display /><BoxedMath math="c=10" /></>,
                            },
                            {
                                prompt: <>For an angle, the opposite side is 5 and the hypotenuse is 13. Find its sine.</>,
                                solution: <><ScrollMath math="\sin\theta=\frac{5}{13}\quad" display /><BoxedMath math="\displaystyle \frac{5}{13}" /></>,
                            },
                            {
                                prompt: <>Find the hypotenuse of a 45-45-90 triangle with legs of length 7.</>,
                                solution: <><BoxedMath math="7\sqrt{2}" /></>,
                            },
                            {
                                prompt: <>A 30-60-90 triangle has a shortest side of 4. Find the other two sides.</>,
                                solution: <><BoxedMath math="4\sqrt{3}\text{ and }8" /></>,
                            },
                            {
                                prompt: <>A right triangle has a hypotenuse of 12 and an angle of 30°. Find the side opposite the angle.</>,
                                solution: <><ScrollMath math="x=12\sin(30^\circ)=12\left(\frac12\right)" display /><BoxedMath math="x=6" /></>,
                            },
                            {
                                prompt: <>A right triangle has acute angles of 38° and <InlineMath math="x" />. Find <InlineMath math="x" />.</>,
                                solution: <><ScrollMath math="x=90^\circ-38^\circ\quad" display /><BoxedMath math="52^\circ" /></>,
                            },
                            {
                                prompt: <>A 45-45-90 triangle has a hypotenuse of 10. Find the length of each leg.</>,
                                solution: <>
                                    <ScrollMath math="x\sqrt{2}=10\quad" display />
                                    <BoxedMath math="x=5\sqrt{2}" />
                                </>,
                            },
                            {
                                prompt: <>A 45-45-90 triangle has one leg of length 6. Find its hypotenuse and the other leg.</>,
                                solution: <>
                                    <ScrollMath math="6:6:6\sqrt{2}\quad" display />
                                    <BoxedMath math="6,\quad 6\sqrt{2}" />
                                </>,
                            },
                            {
                                prompt: <>A 30-60-90 triangle has a hypotenuse of 14. Find the shortest leg and the longer leg.</>,
                                solution: <>
                                    <ScrollMath math="x: x\sqrt{3}:2x=14" display />
                                    <ScrollMath math="2x=14\implies x=7" display />
                                    <BoxedMath math="7,\quad 7\sqrt{3}" />
                                </>,
                            },
                            {
                                prompt: <>A 30-60-90 triangle has a longer leg of length <InlineMath math="9\sqrt{3}" />. Find the shortest leg and hypotenuse.</>,
                                solution: <>
                                    <ScrollMath math="x\sqrt{3}=9\sqrt{3}\quad" display />
                                    <ScrollMath math="x=9\quad" display />
                                    <BoxedMath math="9,18" />
                                </>,
                            },
                            {
                                prompt: <>A right triangle has angles of 45° and 90°. If its hypotenuse is <InlineMath math="12\sqrt{2}" />, find both legs.</>,
                                solution: <>
                                    <ScrollMath math="x\sqrt{2}=12\sqrt{2}\quad" display />
                                    <BoxedMath math="x=12" />
                                </>,
                            },
                            {
                                prompt: <>A 30-60-90 triangle has a shortest leg of 5. Find all three angles.</>,
                                solution: <>
                                    <ScrollMath math="30^\circ+60^\circ+90^\circ=180^\circ\quad" display />
                                    <BoxedMath math="30^\circ,\quad60^\circ,\quad90^\circ" />
                                </>,
                            },
                            {
                                prompt: <>A right triangle has legs of equal length. One acute angle is  <InlineMath math="x" />. Find both acute angles.</>,
                                solution: <>
                                    <ScrollMath math="x+x=90^\circ\quad" display />
                                    <BoxedMath math="x=45^\circ" />
                                </>,
                            },
                            {
                                prompt: <>A 30-60-90 triangle has a shortest leg of 8. Find the perimeter of the triangle.</>,
                                solution: <>
                                    <ScrollMath math="P=8+8\sqrt{3}+16\quad" display />
                                    <BoxedMath math="P=24+8\sqrt{3}" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 3 */}
                <section id="section3" className="mt-2">
                    <h2>Trigonometry Extended: The Circular Functions</h2>

                    <div id="section3-1" className="mx-5">
                        <h3>Initial and Terminal Sides</h3>
                        <p>
                            An angle in standard position is drawn with its vertex at the
                            origin and its initial side along the positive x-axis. Rotating
                            the initial side creates the terminal side.
                        </p>
                        <p>
                            Angles are measured from the initial side to the terminal side.
                            The direction of rotation determines whether the angle is
                            positive or negative.
                        </p>
                    </div>

                    <div id="section3-2" className="mx-5">
                        <h3>Positive, Negative, and Coterminal Angles</h3>
                        <p>
                            Positive angles rotate counterclockwise, while negative angles
                            rotate clockwise. Coterminal angles share the same initial and
                            terminal sides but may have different measures.
                        </p>
                        <ScrollMath math="\theta_{\text{coterminal}}=\theta+360^\circ k" display />
                        <p>
                            In radians, use <InlineMath math="2\pi k" /> instead of <InlineMath math="360^\circ k" />, where <InlineMath math="k" /> is any integer.
                        </p>
                    </div>

                    <div id="section3-3" className="mx-5">
                        <h3>Trigonometric Functions in the Coordinate Plane</h3>
                        <p>
                            A point <InlineMath math="(x,y)" /> on the terminal side of an
                            angle can be used to define all six trigonometric functions.
                            Let <InlineMath math="r" /> be the distance from the origin:
                        </p>
                        <ScrollMath math="r=\sqrt{x^2+y^2}" display />
                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <tbody>
                                    <tr><th>Sine</th><td><ScrollMath math="\sin\theta=\frac{y}{r}" display /></td></tr>
                                    <tr><th>Cosine</th><td><ScrollMath math="\cos\theta=\frac{x}{r}" display /></td></tr>
                                    <tr><th>Tangent</th><td><ScrollMath math="\tan\theta=\frac{y}{x}" display /></td></tr>
                                    <tr><th>Cosecant</th><td><ScrollMath math="\csc\theta=\frac{r}{y}" display /></td></tr>
                                    <tr><th>Secant</th><td><ScrollMath math="\sec\theta=\frac{r}{x}" display /></td></tr>
                                    <tr><th>Cotangent</th><td><ScrollMath math="\cot\theta=\frac{x}{y}" display /></td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p>
                            These definitions work in every quadrant, not just Quadrant I.
                            The signs of <InlineMath math="x" /> and <InlineMath math="y" /> determine the signs of the trigonometric functions.
                        </p>
                        <p>
                            Remember: sine and cosecant follow the sign of y; cosine and
                            secant follow the sign of x; tangent and cotangent depend on
                            the signs of both coordinates.
                        </p>
                    </div>

                    <div id="section3-4" className="mx-5">
                        <h3>Reference Angles and Reference Triangles</h3>
                        <p>
                            A reference angle is the acute angle between the terminal side
                            of an angle and the x-axis. A reference triangle is the right
                            triangle formed by dropping a perpendicular from a point on
                            the terminal side to the x-axis.
                        </p>
                        <p>For an angle between 0° and 360°:</p>
                        <ul>
                            <li>Quadrant I: <InlineMath math="\alpha=\theta" /></li>
                            <li>Quadrant II: <InlineMath math="\alpha=180^\circ-\theta" /></li>
                            <li>Quadrant III: <InlineMath math="\alpha=\theta-180^\circ" /></li>
                            <li>Quadrant IV: <InlineMath math="\alpha=360^\circ-\theta" /></li>
                        </ul>
                        <p>
                            Find the reference angle first, then use the quadrant to
                            determine the sign of each trigonometric function.
                        </p>
                    </div>

                    <div id="section3-5" className="mx-5">
                        <h3>Evaluating Trigonometric Functions Without a Calculator</h3>
                        <p>
                            Exact trigonometric values can be found using special triangles
                            and the unit circle. The most common reference angles are
                            30°, 45°, and 60°.
                        </p>
                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr><th>Angle</th><th><InlineMath math="\sin\theta" /></th><th><InlineMath math="\cos\theta" /></th><th><InlineMath math="\tan\theta" /></th></tr>
                                </thead>
                                <tbody>
                                    <tr><th>30°</th><td><InlineMath math="\displaystyle \frac12" /></td><td><InlineMath math="\displaystyle \frac{\sqrt3}{2}" /></td><td><InlineMath math="\displaystyle \frac{\sqrt3}{3}" /></td></tr>
                                    <tr><th>45°</th><td><InlineMath math="\displaystyle \frac{\sqrt2}{2}" /></td><td><InlineMath math="\displaystyle \frac{\sqrt2}{2}" /></td><td><InlineMath math="1" /></td></tr>
                                    <tr><th>60°</th><td><InlineMath math="\displaystyle \frac{\sqrt3}{2}" /></td><td><InlineMath math="\displaystyle \frac12" /></td><td><InlineMath math="\sqrt3" /></td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p>
                            For angles outside Quadrant I, use the reference angle to find
                            the absolute value and then apply the correct sign.
                        </p>
                    </div>

                    <div id="section3-6" className="mx-5">
                        <h3>Quadrantal Angles and the Unit Circle</h3>
                        <p>
                            Quadrantal angles have terminal sides on either the x-axis or
                            y-axis. Their measures are multiples of 90° or <InlineMath math="\displaystyle \frac{\pi}{2}" /> radians.
                        </p>
                        <p>
                            The unit circle is a circle centered at the origin with radius
                            1. A point on the circle has coordinates:
                        </p>
                        <BoxedMath math="(x,y)=(\cos\theta,\sin\theta)" />
                        <p>
                            Because the radius is 1, the x-coordinate gives cosine and
                            the y-coordinate gives sine.
                        </p>
                    </div>

                    <div id="section3-7" className="mx-5">
                        <h3>Trigonometric Functions of Real Numbers</h3>
                        <p>
                            A real number can represent the directed distance traveled
                            around the unit circle, measured in radians. The corresponding
                            point on the circle determines the sine and cosine values.
                        </p>
                        <ScrollMath math="(\cos t,\sin t)" display />
                        <p>
                            This allows trigonometric functions to be defined for every
                            real number, including negative numbers and values greater
                            than <InlineMath math="2\pi" />.
                        </p>
                    </div>

                    <div id="section3-8" className="mx-5">
                        <h3>Periodic Functions</h3>
                        <p>
                            A periodic function repeats its values at regular intervals.
                            The smallest positive interval over which the function repeats
                            is called its period.
                        </p>
                        <ScrollMath math="f(x+T)=f(x)" display />
                        <p>
                            Sine and cosine have a period of <InlineMath math="2\pi" />,
                            while tangent has a period of <InlineMath math="\pi" />.
                        </p>
                    </div>

                    <div id="section3-9" className="mx-5">
                        <h3>The 16-Point Circle</h3>
                        <p>
                            The 16-point circle divides a full revolution into 16 equal
                            angles. Each step is 22.5° or <InlineMath math="\displaystyle \frac{\pi}{8}" />
                            radians. It includes the familiar 30°, 45°, and 60° reference
                            angles only where applicable; its main purpose is to provide
                            additional commonly used angle locations.
                        </p>
                        <p>
                            To evaluate a point on the circle, identify its angle, determine
                            its reference angle, and apply the correct quadrant signs.
                            Not every 16-point angle has a simple radical value.
                        </p>
                    </div>

                    <PracticeSection
                        id="trig-circular-functions-practice"
                        problems={[
                            {
                                prompt: <>Find a positive coterminal angle for <InlineMath math="-45^\circ" />.</>,
                                solution: <><ScrollMath math="-45^\circ+360^\circ=315^\circ\quad" display /><BoxedMath math="315^\circ" /></>,
                            },
                            {
                                prompt: <>A point on the terminal side is <InlineMath math="(3,4)" />. Find <InlineMath math="r" />, sine, and cosine.</>,
                                solution: <><ScrollMath math="r=\sqrt{3^2+4^2}=5" display /><ScrollMath math="\sin\theta=\frac45,\quad\cos\theta=\frac35" display /><BoxedMath math="\displaystyle r=5,\ \sin\theta=\frac45,\ \cos\theta=\frac35" /></>,
                            },
                            {
                                prompt: <>Find the reference angle of <InlineMath math="150^\circ" />.</>,
                                solution: <><ScrollMath math="180^\circ-150^\circ=30^\circ\quad" display /><BoxedMath math="30^\circ" /></>,
                            },
                            {
                                prompt: <>Evaluate <InlineMath math="\sin(210^\circ)" /> exactly.</>,
                                solution: <><ScrollMath math="\sin(210^\circ)=-\sin(30^\circ)\quad" display /><BoxedMath math="\displaystyle -\frac12" /></>,
                            },
                            {
                                prompt: <>Find the coordinates on the unit circle at <InlineMath math="270^\circ" />.</>,
                                solution: <><BoxedMath math="(0,-1)" /></>,
                            },
                            {
                                prompt: <>What is the period of <InlineMath math="f(x)=\cos x" />?</>,
                                solution: <><BoxedMath math="2\pi" /></>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 4 */}
                <section id="section4" className="mt-2">
                    <h2>Graphs of Sine and Cosine: Sinusoids</h2>

                    <div id="section4-1" className="mx-5">
                        <h3>Sinusoids and Their Attributes</h3>
                        <p>
                            A sinusoid is a smooth, repeating wave modeled by a sine or
                            cosine function. Its main attributes include amplitude,
                            period, frequency, and midline.
                        </p>
                        <p>
                            The amplitude is the distance from the midline to a maximum
                            or minimum. The midline is halfway between the maximum and
                            minimum values.
                        </p>
                        <ScrollMath math="y=A\sin x+D\qquad y=A\cos x+D" display />
                        <ul>
                            <li><InlineMath math="|A|" /> is the amplitude.</li>
                            <li><InlineMath math="D" /> is the vertical shift or midline.</li>
                        </ul>
                    </div>

                    <div id="section4-2" className="mx-5">
                        <h3>Stretches, Periods, and Frequencies</h3>
                        <p>The general sinusoidal form is:</p>
                        <BoxedMath math="y=A\sin(B(x-C))+D" />
                        <p>
                            The same form works with cosine. The parameters control the
                            graph:
                        </p>
                        <ul>
                            <li><InlineMath math="|A|" /> controls amplitude and vertical stretch.</li>
                            <li><InlineMath math="B" /> controls horizontal compression or stretch.</li>
                            <li><InlineMath math="C" /> shifts the graph horizontally.</li>
                            <li><InlineMath math="D" /> shifts the graph vertically.</li>
                        </ul>
                        <p>The period and frequency are:</p>
                        <ScrollMath math="\text{Period}=\frac{2\pi}{|B|}, \text{Frequency}=\frac{|B|}{2\pi}" display />
                    </div>

                    <div id="section4-3" className="mx-5">
                        <h3>Graphs of Sine and Cosine</h3>
                        <p>
                            The basic sine and cosine graphs have an amplitude of 1,
                            a midline of 0, and a period of <InlineMath math="2\pi" />.
                            Sine begins at the midline, while cosine begins at its maximum.
                        </p>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <p className="text-center">Sine</p>
                                <Mafs viewBox={{ x: [-2 * Math.PI, 2 * Math.PI], y: [-2, 2] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian xAxis={{ lines: Math.PI, subdivisions: 2, labels: labelPi, }} />
                                    <Plot.OfX y={(x) => Math.sin(x)} />
                                </Mafs>
                            </div>
                            <div className="col-md-6">
                                <p className="text-center">Cosine</p>
                                <Mafs viewBox={{ x: [-2 * Math.PI, 2 * Math.PI], y: [-2, 2] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian xAxis={{ lines: Math.PI, subdivisions: 2, labels: labelPi, }} />
                                    <Plot.OfX y={(x) => Math.cos(x)} />
                                </Mafs>
                            </div>
                        </div>
                        <p>
                            One complete cycle can be described using five key points:
                            the starting point, maximum, midline crossing, minimum, and
                            ending point.
                        </p>
                    </div>

                    <div id="section4-4" className="mx-5">
                        <h3>Transforming Sinusoids</h3>
                        <p>
                            Transformations change the location, height, or width of a
                            sinusoidal graph. Consider:
                        </p>
                        <ScrollMath math="y=3\sin\left(2\left(x-\frac{\pi}{4}\right)\right)+1" display />
                        <ul>
                            <li>Amplitude: 3</li>
                            <li>Period: <InlineMath math="\displaystyle \frac{2\pi}{2}=\pi" /></li>
                            <li>Phase shift: <InlineMath math="\displaystyle \frac{\pi}{4}" /> to the right</li>
                            <li>Midline: <InlineMath math="y=1" /></li>
                        </ul>
                    </div>

                    <PracticeSection
                        id="trig-sinusoids-practice"
                        problems={[
                            {
                                prompt: <>Find the amplitude and period of <InlineMath math="y=4\sin(2x)" />.</>,
                                solution: <><ScrollMath math="A=4,\quad T=\frac{2\pi}{2}=\pi" display /><BoxedMath math="A=4,\quad T=\pi" /></>,
                            },
                            {
                                prompt: <>Find the midline of <InlineMath math="y=3\cos x-5" />.</>,
                                solution: <><BoxedMath math="y=-5" /></>,
                            },
                            {
                                prompt: <>Find the period of <InlineMath math="y=\sin(5x)" />.</>,
                                solution: <><ScrollMath math="T=\frac{2\pi}{5} \implies" display /><BoxedMath math="\displaystyle \frac{2\pi}{5}" /></>,
                            },
                            {
                                prompt: <>State the amplitude, period, and vertical shift of <InlineMath math="y=-2\sin(3x)+4" />.</>,
                                solution: <><ScrollMath math="A=2,\quad T=\frac{2\pi}{3},\quad D=4" display /><BoxedMath math="\displaystyle 2,\quad\frac{2\pi}{3},\quad4" /></>,
                            },
                            {
                                prompt: <>Write a sine function with amplitude 5, period <InlineMath math="2\pi" />, and midline <InlineMath math="y=2" />.</>,
                                solution: <><BoxedMath math="y=5\sin x+2" /></>,
                            },
                            {
                                prompt: <>Find the phase shift of <InlineMath math="y=\cos(2(x-3))" />.</>,
                                solution: <><BoxedMath math="3\text{ units right}" /></>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 5 */}
                <section id="section5" className="mt-2">
                    <h2>Graphs of Tangent, Cotangent, Secant, and Cosecant</h2>

                    <div id="section5-1" className="mx-5">
                        <h3>Tangent and Cotangent Functions</h3>

                        <p>
                            Tangent and cotangent are ratios of sine and cosine:
                        </p>

                        <ScrollMath math="\tan x=\frac{\sin x}{\cos x},\qquad\cot x=\frac{\cos x}{\sin x}" display />

                        <p>
                            Tangent is undefined wherever cosine is zero, producing
                            vertical asymptotes at <InlineMath math="\displaystyle x=\frac{\pi}{2}+k\pi" />.
                            Cotangent is undefined wherever sine is zero, producing
                            vertical asymptotes at <InlineMath math="x=k\pi" />.
                        </p>

                        <p>
                            Both functions have a period of <InlineMath math="\pi" />.
                            Tangent crosses the x-axis at multiples of <InlineMath math="\pi" />,
                            while cotangent crosses halfway between consecutive asymptotes.
                        </p>

                        <div className="row g-3">
                            {/* TANGENT */}
                            <div className="col-md-6">
                                <p className="text-center">Tangent</p>

                                <Mafs viewBox={{ x: [-Math.PI, Math.PI], y: [-4, 4] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian xAxis={{ lines: Math.PI, subdivisions: 2, labels: labelPi, }} />

                                    {/* Separate branches */}
                                    <Plot.OfX
                                        y={Math.tan}
                                        domain={[-Math.PI, -Math.PI / 2 - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={Math.tan}
                                        domain={[-Math.PI / 2 + 0.05, Math.PI / 2 - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={Math.tan}
                                        domain={[Math.PI / 2 + 0.05, Math.PI]}
                                    />

                                    {/* Vertical asymptotes */}
                                    <Line.Segment
                                        point1={[-Math.PI / 2, -10]}
                                        point2={[-Math.PI / 2, 10]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                    <Line.Segment
                                        point1={[Math.PI / 2, -10]}
                                        point2={[Math.PI / 2, 10]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                </Mafs>
                            </div>

                            {/* COTANGENT */}
                            <div className="col-md-6">
                                <p className="text-center">Cotangent</p>

                                <Mafs viewBox={{ x: [-Math.PI, Math.PI], y: [-4, 4] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian xAxis={{ lines: Math.PI, subdivisions: 2, labels: labelPi, }} />

                                    {/* Separate branches */}
                                    <Plot.OfX
                                        y={(x) => Math.cos(x) / Math.sin(x)}
                                        domain={[-Math.PI + 0.05, -0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => Math.cos(x) / Math.sin(x)}
                                        domain={[0.05, Math.PI - 0.05]}
                                    />

                                    {/* Vertical asymptotes */}
                                    {[-Math.PI, 0, Math.PI].map((x) => (
                                        <Line.Segment
                                            key={x}
                                            point1={[x, -10]}
                                            point2={[x, 10]}
                                            color="red"
                                            style="dashed"
                                            weight={3}
                                        />
                                    ))}
                                </Mafs>
                            </div>
                        </div>
                    </div>

                    <div id="section5-2" className="mx-5">
                        <h3>Secant and Cosecant Functions</h3>

                        <p>
                            Secant and cosecant are the reciprocals of cosine and sine:
                        </p>

                        <ScrollMath math="\sec x=\frac{1}{\cos x},\qquad\csc x=\frac{1}{\sin x}" display />

                        <p>
                            Secant is undefined wherever cosine is zero, and cosecant is
                            undefined wherever sine is zero. Their graphs have separate
                            branches that approach vertical asymptotes.
                        </p>

                        <p>
                            Both functions have a period of <InlineMath math="2\pi" />.
                            Their ranges are <InlineMath math="(-\infty,-1]\cup[1,\infty)" />.
                        </p>

                        <div className="row g-3">
                            {/* SECANT */}
                            <div className="col-md-6">
                                <p className="text-center">Secant</p>

                                <Mafs viewBox={{ x: [-2 * Math.PI, 2 * Math.PI], y: [-4, 4] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian xAxis={{ lines: Math.PI, subdivisions: 2, labels: labelPi, }}/>

                                    {/* Separate branches */}
                                    <Plot.OfX
                                        y={(x) => 1 / Math.cos(x)}
                                        domain={[-2 * Math.PI, -3 * Math.PI / 2 - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => 1 / Math.cos(x)}
                                        domain={[-3 * Math.PI / 2 + 0.05, -Math.PI / 2 - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => 1 / Math.cos(x)}
                                        domain={[-Math.PI / 2 + 0.05, Math.PI / 2 - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => 1 / Math.cos(x)}
                                        domain={[Math.PI / 2 + 0.05, 3 * Math.PI / 2 - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => 1 / Math.cos(x)}
                                        domain={[3 * Math.PI / 2 + 0.05, 2 * Math.PI]}
                                    />

                                    {/* Vertical asymptotes */}
                                    {[
                                        -3 * Math.PI / 2,
                                        -Math.PI / 2,
                                        Math.PI / 2,
                                        3 * Math.PI / 2,
                                    ].map((x) => (
                                        <Line.Segment
                                            key={x}
                                            point1={[x, -20]}
                                            point2={[x, 20]}
                                            color="red"
                                            style="dashed"
                                            weight={3}
                                        />
                                    ))}
                                </Mafs>
                            </div>

                            {/* COSECANT */}
                            <div className="col-md-6">
                                <p className="text-center">Cosecant</p>

                                <Mafs viewBox={{ x: [-2 * Math.PI, 2 * Math.PI], y: [-4, 4] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian xAxis={{ lines: Math.PI, subdivisions: 2, labels: labelPi, }}/>

                                    {/* Separate branches */}
                                    <Plot.OfX
                                        y={(x) => 1 / Math.sin(x)}
                                        domain={[-2 * Math.PI, -Math.PI - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => 1 / Math.sin(x)}
                                        domain={[-Math.PI + 0.05, -0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => 1 / Math.sin(x)}
                                        domain={[0.05, Math.PI - 0.05]}
                                    />
                                    <Plot.OfX
                                        y={(x) => 1 / Math.sin(x)}
                                        domain={[Math.PI + 0.05, 2 * Math.PI]}
                                    />

                                    {/* Vertical asymptotes */}
                                    {[-Math.PI, 0, Math.PI].map((x) => (
                                        <Line.Segment
                                            key={x}
                                            point1={[x, -20]}
                                            point2={[x, 20]}
                                            color="red"
                                            style="dashed"
                                            weight={3}
                                        />
                                    ))}
                                </Mafs>
                            </div>
                        </div>
                    </div>

                    <div id="section5-3" className="mx-5">
                        <h3>Even and Odd Trigonometric Functions</h3>
                        <p>
                            Even and odd functions can be identified by comparing <InlineMath math="f(-x)" /> with <InlineMath math="f(x)" />.
                        </p>
                        <ul>
                            <li>
                                An even function satisfies <InlineMath math="f(-x)=f(x)" />.
                                Its graph is symmetric about the y-axis.
                            </li>
                            <li>
                                An odd function satisfies <InlineMath math="f(-x)=-f(x)" />.
                                Its graph is symmetric about the origin.
                            </li>
                        </ul>
                        <p>The trigonometric functions have these properties:</p>
                        <div className="table-responsive">
                            <table className="table table-bordered text-center">
                                <thead><tr><th>Even</th><th>Odd</th></tr></thead>
                                <tbody><tr><td>Cosine, Secant</td><td>Sine, Cosecant, Tangent, Cotangent</td></tr></tbody>
                            </table>
                        </div>
                    </div>

                    <div id="section5-4" className="mx-5">
                        <h3>Analyzing Trigonometric Graphs</h3>
                        <p>
                            When analyzing a trigonometric graph, look for its roots,
                            period, and vertical asymptotes. Roots are the x-values where
                            the graph crosses or touches the x-axis.
                        </p>
                        <ul>
                            <li><strong>Roots:</strong> solve <InlineMath math="f(x)=0" />.</li>
                            <li><strong>Period:</strong> determine the horizontal length of one complete cycle.</li>
                            <li><strong>Asymptotes:</strong> find where the function is undefined and approaches infinity or negative infinity.</li>
                        </ul>
                        <p>For example, for tangent:</p>
                        <ScrollMath math="\tan x=0\quad\text{when}\quad x=k\pi" display />
                        <ScrollMath math="\text{Vertical asymptotes: }x=\frac{\pi}{2}+k\pi" display />
                    </div>

                    <PracticeSection
                        id="trig-other-graphs-practice"
                        problems={[
                            {
                                prompt: <>What is the period of <InlineMath math="y=\tan x" />?</>,
                                solution: <><BoxedMath math="\pi" /></>,
                            },
                            {
                                prompt: <>Where is <InlineMath math="y=\tan x" /> undefined on <InlineMath math="[0,2\pi]" />?</>,
                                solution: <><BoxedMath math="x=\frac{\pi}{2},\frac{3\pi}{2}" /></>,
                            },
                            {
                                prompt: <>What is the range of <InlineMath math="y=\sec x" />?</>,
                                solution: <><BoxedMath math="(-\infty,-1]\cup[1,\infty)" /></>,
                            },
                            {
                                prompt: <>Is <InlineMath math="f(x)=\sin x" /> even or odd?</>,
                                solution: <><ScrollMath math="\sin(-x)=-\sin x" display /><BoxedMath math="\text{Odd}" /></>,
                            },
                            {
                                prompt: <>Find the roots of <InlineMath math="y=\cos x" /> on <InlineMath math="[0,2\pi]" />.</>,
                                solution: <><BoxedMath math="x=\frac{\pi}{2},\frac{3\pi}{2}" /></>,
                            },
                            {
                                prompt: <>Is <InlineMath math="f(x)=\sec x" /> even or odd?</>,
                                solution: <><ScrollMath math="\sec(-x)=\sec x" display /><BoxedMath math="\text{Even}" /></>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 6 */}
                <section id="section6" className="mt-2">
                    <h2>Inverse Trigonometric Functions</h2>

                    <div id="section6-1" className="mx-5">
                        <h3>Inverse Sine, Cosine, and Tangent</h3>
                        <p>
                            Inverse trigonometric functions return an angle when given a
                            trigonometric ratio. They are also called arcsine, arccosine,
                            and arctangent.
                        </p>
                        <div className="table-responsive">
                            <table className="table table-bordered text-center">
                                <tbody>
                                    <tr><th>Inverse sine</th><td><ScrollMath math="\sin^{-1}(x)=\arcsin(x)" /></td></tr>
                                    <tr><th>Inverse cosine</th><td><ScrollMath math="\cos^{-1}(x)=\arccos(x)" /></td></tr>
                                    <tr><th>Inverse tangent</th><td><ScrollMath math="\tan^{-1}(x)=\arctan(x)" /></td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p>
                            The notation <InlineMath math="\sin^{-1}(x)" /> means inverse
                            sine, not the reciprocal of sine. The reciprocal is
                            <InlineMath math="\csc x" />.
                        </p>
                        <p>
                            Inverse functions use restricted ranges so that each input
                            produces exactly one output angle.
                        </p>
                    </div>

                    <div id="section6-2" className="mx-5">
                        <h3>Evaluating Inverse Trigonometric Functions</h3>
                        <p>
                            To evaluate an inverse trigonometric function without a
                            calculator, identify the angle in its principal range that
                            produces the given ratio.
                        </p>
                        <ul>
                            <li><InlineMath math="\arcsin x" /> returns an angle from <InlineMath math="\displaystyle -\frac{\pi}{2}" /> to <InlineMath math="\displaystyle \frac{\pi}{2}" />.</li>
                            <li><InlineMath math="\arccos x" /> returns an angle from 0 to <InlineMath math="\pi" />.</li>
                            <li><InlineMath math="\arctan x" /> returns an angle from <InlineMath math="\displaystyle -\frac{\pi}{2}" /> to <InlineMath math="\displaystyle \frac{\pi}{2}" />, excluding the endpoints.</li>
                        </ul>
                        <p>Examples:</p>
                        <ScrollMath math="\arcsin\left(\frac12\right)=\frac{\pi}{6}" display />
                        <ScrollMath math="\arccos\left(-\frac12\right)=\frac{2\pi}{3}" display />
                        <ScrollMath math="\arctan(1)=\frac{\pi}{4}" display />
                    </div>

                    <div id="section6-3" className="mx-5">
                        <h3>Graphs and Properties of Inverse Functions</h3>
                        <p>
                            Inverse trigonometric graphs are restricted versions of the
                            original trigonometric functions. The restrictions allow the
                            functions to pass the horizontal line test and have inverses.
                        </p>

                        <div className="row g-3">
                            {/* ARCSINE */}
                            <div className="col-md-4">
                                <p className="text-center">Arcsine</p>
                                <Mafs viewBox={{ x: [-1.2, 1.2], y: [-2, 2] }} pan={false}>
                                    <Coordinates.Cartesian />
                                    <Plot.OfX
                                        y={(x) => Math.asin(x)}
                                        domain={[-1, 1]}
                                    />
                                    <Line.Segment
                                        point1={[-1, 15]}
                                        point2={[-1, -15]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                    <Line.Segment
                                        point1={[1, 15]}
                                        point2={[1, -15]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                </Mafs>
                            </div>

                            {/* ARCCOSINE */}
                            <div className="col-md-4">
                                <p className="text-center">Arccosine</p>
                                <Mafs viewBox={{ x: [-1.2, 1.2], y: [-0.5, 3.5] }} pan={false}>
                                    <Coordinates.Cartesian />
                                    <Plot.OfX
                                        y={(x) => Math.acos(x)}
                                        domain={[-1, 1]}
                                    />
                                    <Line.Segment
                                        point1={[-1, 15]}
                                        point2={[-1, -15]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                    <Line.Segment
                                        point1={[1, 15]}
                                        point2={[1, -15]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                </Mafs>
                            </div>

                            {/* ARCTANGENT */}
                            <div className="col-md-4">
                                <p className="text-center">Arctangent</p>
                                <Mafs viewBox={{ x: [-4, 4], y: [-2, 2] }} pan={false}>
                                    <Coordinates.Cartesian
                                        yAxis={{
                                            lines: Math.PI,
                                            subdivisions: 2,
                                            labels: labelPi,
                                        }}
                                    />
                                    <Plot.OfX
                                        y={(x) => Math.atan(x)}
                                    />
                                    <Line.Segment
                                        point1={[10, Math.PI / 2]}
                                        point2={[-10, Math.PI / 2]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                    <Line.Segment
                                        point1={[10, -Math.PI / 2]}
                                        point2={[-10, -Math.PI / 2]}
                                        color="red"
                                        style="dashed"
                                        weight={3}
                                    />
                                </Mafs>
                            </div>
                        </div>
                    </div>

                    <div id="section6-4" className="mx-5">
                        <h3>Composing Trigonometric and Inverse Trigonometric Functions</h3>
                        <p>
                            Composing a trigonometric function with its inverse can return
                            the original input, provided the input is in the appropriate
                            domain or principal range.
                        </p>
                        <ScrollMath math="\sin(\arcsin x)=x,\qquad -1\leq x\leq1" display />
                        <ScrollMath math="\cos(\arccos x)=x,\qquad -1\leq x\leq1" display />
                        <ScrollMath math="\tan(\arctan x)=x,\qquad x\in\mathbb{R}" display />
                        <p>
                            The reverse compositions return an angle only when it is in
                            the principal range of the inverse function.
                        </p>
                    </div>

                    <PracticeSection
                        id="trig-inverse-practice"
                        problems={[
                            {
                                prompt: <>Evaluate <InlineMath math="\arcsin\left(\frac{\sqrt{2}}{2}\right)" />.</>,
                                solution: <><BoxedMath math="\frac{\pi}{4}" /></>,
                            },
                            {
                                prompt: <>Evaluate <InlineMath math="\arccos\left(\frac12\right)" />.</>,
                                solution: <><BoxedMath math="\frac{\pi}{3}" /></>,
                            },
                            {
                                prompt: <>Evaluate <InlineMath math="\arctan(-1)" />.</>,
                                solution: <><BoxedMath math="-\frac{\pi}{4}" /></>,
                            },
                            {
                                prompt: <>Evaluate <InlineMath math="\sin(\arcsin(0.3))" />.</>,
                                solution: <><BoxedMath math="0.3" /></>,
                            },
                            {
                                prompt: <>Evaluate <InlineMath math="\cos(\arccos(-0.8))" />.</>,
                                solution: <><BoxedMath math="-0.8" /></>,
                            },
                            {
                                prompt: <>Evaluate <InlineMath math="\arcsin(-1)" />.</>,
                                solution: <><BoxedMath math="-\frac{\pi}{2}" /></>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 7 */}
                <section id="section7" className="mt-2">
                    <h2>Solving Problems with Trigonometry</h2>

                    <div id="section7-1" className="mx-5">
                        <h3>Angles of Elevation and Depression</h3>
                        <p>
                            An angle of elevation is measured upward from a horizontal
                            line of sight. An angle of depression is measured downward
                            from a horizontal line of sight.
                        </p>
                        <p>
                            These problems can often be modeled using right triangles.
                            Identify the known sides, choose the appropriate trigonometric
                            ratio, and solve for the unknown distance or angle.
                        </p>
                        <p>
                            Example: A person stands 40 feet from a building and looks at
                            its top at an angle of elevation of 35°. Find the building's
                            height above the person's eye level.
                        </p>
                        <ScrollMath math="\tan(35^\circ)=\frac{h}{40}" display />
                        <ScrollMath math="h=40\tan(35^\circ)\approx28.0" display />
                        <p>
                            The height is approximately 28 feet above the observer's
                            eye level. If the observer's height is included, add it to
                            the calculated height.
                        </p>
                    </div>

                    <div id="section7-2" className="mx-5">
                        <h3>Simple Harmonic Motion</h3>
                        <p>
                            Simple harmonic motion describes repeated back-and-forth
                            movement around an equilibrium position. It can be modeled
                            using sine and cosine functions.
                        </p>
                        <BoxedMath math="d(t)=A\cos(\omega t+\phi)+D" />
                        <ul>
                            <li><InlineMath math="A" /> is the amplitude, or maximum displacement from equilibrium.</li>
                            <li><InlineMath math="\omega" /> is the angular frequency.</li>
                            <li><InlineMath math="\phi" /> is the phase shift.</li>
                            <li><InlineMath math="D" /> is the equilibrium position.</li>
                        </ul>
                        <p>The period is related to angular frequency by:</p>
                        <BoxedMath math="\displaystyle T=\frac{2\pi}{|\omega|}" />
                        <p>
                            For example, a spring moving 5 centimeters above and below
                            equilibrium with a period of 4 seconds can be modeled by:
                        </p>
                        <ScrollMath math="d(t)=5\cos\left(\frac{\pi}{2}t\right)" display />
                    </div>

                    <PracticeSection
                        id="trig-applications-practice"
                        problems={[
                            {
                                prompt: <>A person stands 30 feet from a tree. The angle of elevation to its top is 40°. Find the height above eye level.</>,
                                solution: <><ScrollMath math="h=30\tan(40^\circ)\approx25.2" display /><BoxedMath math="25.2\text{ ft}" /></>,
                            },
                            {
                                prompt: <>A ladder 12 feet long makes a 60° angle with the ground. How high up the wall does it reach?</>,
                                solution: <><ScrollMath math="h=12\sin(60^\circ)=6\sqrt3" display /><BoxedMath math="6\sqrt3\text{ ft}" /></>,
                            },
                            {
                                prompt: <>A person looks down from a 50-foot building at an angle of depression of 30°. How far away is the object from the building's base?</>,
                                solution: <><ScrollMath math="\tan(30^\circ)=\frac{50}{x}" display /><ScrollMath math="x=\frac{50}{\tan(30^\circ)}=50\sqrt3" display /><BoxedMath math="50\sqrt3\text{ ft}" /></>,
                            },
                            {
                                prompt: <>A simple harmonic motion model has amplitude 8 and period 6 seconds. Find its angular frequency.</>,
                                solution: <><ScrollMath math="\omega=\frac{2\pi}{6}=\frac{\pi}{3}\quad" display /><BoxedMath math="\frac{\pi}{3}" /></>,
                            },
                            {
                                prompt: <>A motion model is <InlineMath math="d(t)=3\sin(2t)" />. Find its amplitude and period.</>,
                                solution: <><ScrollMath math="A=3,\quad T=\frac{2\pi}{2}=\pi" display /><BoxedMath math="A=3,\quad T=\pi" /></>,
                            },
                            {
                                prompt: <>A pendulum completes one cycle every 5 seconds. What is its frequency in cycles per second?</>,
                                solution: <><ScrollMath math="f=\frac{1}{T}=\frac15" display /><BoxedMath math="0.2\text{ cycles per second}" /></>,
                            },
                        ]}
                    />
                </section>

            </div>
        </>
    );
}