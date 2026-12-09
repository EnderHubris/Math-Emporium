import { Coordinates, Line, Mafs, Plot, Point, Theme } from "mafs";
import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import VLTRender from "../../components/demos/VerticalLineTest";
import ParametricCircle from "../../components/demos/ParametricCircle";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";

const STEPS = Array.from({ length: 8 }, (_, i) => i - 4);
function GreatestIntegerPlot() {
    return (
        <>
            {STEPS.map(n => (
                <g key={n}>
                    <Line.Segment point1={[n, n]} point2={[n + 1, n]} color="black" />

                    {/* Closed endpoint (left): x = n is included */}
                    <Point x={n} y={n} svgCircleProps={{ r: 3 }} />

                    {/* Open endpoint (right): fill with the card background to hide the line end */}
                    
                    <Point x={n+1} y={n} color=""
                        svgCircleProps={{
                            r: 3, // Default radius in Mafs is 6
                            fill: "var(--mafs-bg)", // Matches canvas background
                            stroke: Theme.foreground,
                            strokeWidth: 2,
                        }}
                    />
                </g>
            ))}
        </>
    );
}

const TOC: TocItem[] = [
    { id: "section1", title: "Functions and Their Properties", subsections: [
        { id: "section1-1", title: "Domain & Range" },
        { id: "section1-2", title: "Continuity" },
        { id: "section1-3", title: "Increasing/Decreasing" },
        { id: "section1-4", title: "Boundaries" },
        { id: "section1-5", title: "Extremas" },
        { id: "section1-6", title: "Asymtopes" },
    ] },
    { id: "section2", title: "12-Basic Functions", subsections: [] },
    { id: "section3", title: "Building Functions from Functions", subsections: [] },
    { id: "section4", title: "Parametric Relations and Inverses", subsections: [] },
    { id: "section5", title: "Graphical Transformations", subsections: [] },
    { id: "section6", title: "Modeling with Functions", subsections: [] },
];

export default function FuncsAndGraphs() {
    return (
        <>
            <h1>Functions & Graphs</h1>
            <p className="text-muted">
                This section will begin the study of functions. We will introduce properties functions have
                and how they are shown in notation and terminology. These will serve you tell in later topics.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">
                <section id="section1">
                    <h2>Functions and Their Properties</h2>

                    <section id="section1-1" className="mt-2">
                        <h3>Domain & Range</h3>

                        <div className="mx-5">
                            <p>
                                The definition of a function is that every input (x) has exactly one output (y), such that <InlineMath  math="y = f(x)" />.
                                The input-set for a function is called the <i>domain</i> and the output-set of said function is called the <i>range</i>.
                            </p>

                            <p>
                                <b>How can you tell if a <InlineMath  math="f(x)" /> is a function?</b><br />
                                We do this by using the <i>Vertical Line Test (VLT)</i>, when you draw a vertical on the
                                graph of <InlineMath  math="f(x)" /> the property must hold; A <InlineMath  math="f(x)" /> is called
                                a function if and only if there exists no vertical line that intersects the
                                graph of <InlineMath  math="f(x)" /> more than once.
                            </p>

                            <div className="mb-3">
                                <VLTRender />
                            </div>

                            <p>
                                Let us focus on finding the domain of <ScrollMath math="f(x) = x^2 + 5"/>. First we check if it passes the VLT and it does.
                                This is a quadratic equation whose origin is at (0,5) opening up along the positive y-axis.

                                Given that this function has a endless input set we can define the domain as <InlineMath math="D: (-\infty, \infty)" /> or
                                we can use a defined number set like Real-Numbers denoted as <InlineMath math="D: \mathbb{R}" />.
                            </p>

                            <p>
                                Now that we know how to find the domain of <ScrollMath math="f(x) = x^2 + 5"/>, lets take a look at the range of the previous function.
                                We can infer that the resulting values of <ScrollMath math="x^2"/> are greater-than or equal to zero. Now we need to include the vertical
                                shift. We can observe from the graph that the resulting values of the function are greater-than or equal to 5. We can denote this as <InlineMath math="R: f(x) \geq 5"/>.
                            </p>

                            <PracticeSection
                                id="domain-n-range"
                                problems={[
                                    {
                                        prompt: <>Use the Vertical Line Test to determine whether <ScrollMath math="f(x)=x^2+2" /> represents a function.</>,
                                        solution: <>Yes. Every vertical line intersects the graph at most once.</>,
                                    },
                                    {
                                        prompt: <>Use the Vertical Line Test to determine whether <ScrollMath math="x=y^2" /> represents a function of <InlineMath math="x" />.</>,
                                        solution: <>No. For most positive values of <InlineMath math="x" />, a vertical line intersects the graph twice.</>,
                                    },
                                    {
                                        prompt: <>Does the relation <ScrollMath math="y=\pm\sqrt{x}" /> represent a function?</>,
                                        solution: <>No. Each positive value of <InlineMath math="x" /> produces two different values of <InlineMath math="y" />.</>,
                                    },
                                    {
                                        prompt: <>Find the domain of <ScrollMath math="f(x)=\sqrt{x-3}" /> in interval notation.</>,
                                        solution: <InlineMath math="[3,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the domain of <ScrollMath math="f(x)=\frac{1}{x-5}" /> in interval notation.</>,
                                        solution: <InlineMath math="(-\infty,5)\cup(5,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the domain of <ScrollMath math="f(x)=x^2-4x+1" /> in interval notation.</>,
                                        solution: <InlineMath math="(-\infty,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the domain of <ScrollMath math="f(x)=\sqrt{9-x^2}" /> in interval notation.</>,
                                        solution: <InlineMath math="[-3,3]" />,
                                    },
                                    {
                                        prompt: <>Find the range of <ScrollMath math="f(x)=x^2+3" /> in interval notation.</>,
                                        solution: <InlineMath math="[3,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the range of <ScrollMath math="f(x)=-(x-2)^2+5" /> in interval notation.</>,
                                        solution: <InlineMath math="(-\infty,5]" />,
                                    },
                                    {
                                        prompt: <>Find the range of <ScrollMath math="f(x)=2x-7" /> in interval notation.</>,
                                        solution: <InlineMath math="(-\infty,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the range of <ScrollMath math="f(x)=\sqrt{x+4}" /> in interval notation.</>,
                                        solution: <InlineMath math="[0,\infty)" />,
                                    },
                                    {
                                        prompt: <>A function has a domain of <InlineMath math="[-2,6]" /> and a range of <InlineMath math="[1,9]" />. What are its smallest and largest possible input and output values?</>,
                                        solution: <>Smallest input: <InlineMath math="-2" />; largest input: <InlineMath math="6" />. Smallest output: <InlineMath math="1" />; largest output: <InlineMath math="9" />.</>,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section1-2" className="mt-2">
                        <h3>Continuity</h3>

                        <div className="mx-5">
                            <p>
                                Continuity is a property of a function's graph. The main idea is
                                that a continuous graph can be drawn without lifting your pencil.
                                Graphs that contain holes, jumps, or other undefined behavior
                                are considered discontinuous.
                            </p>

                            <p>
                                There are three common types of discontinuity:
                            </p>

                            <div className="row g-4 my-3">
                                <div className="col-12 col-md-4">
                                    <h5>1. Removable Discontinuity</h5>
                                    <p>
                                        A removable discontinuity occurs when a graph has a hole.
                                        The function approaches the same value from both sides,
                                        but the point is missing or defined elsewhere.
                                    </p>

                                    <Mafs height={250} viewBox={{ x: [-3, 4], y: [-2, 5] }} preserveAspectRatio={false} pan={false} >
                                        <Coordinates.Cartesian subdivisions={2} />

                                        <Plot.OfX
                                            y={(x) => x + 1}
                                            color="#c025eb"
                                        />

                                        <Point
                                            x={1}
                                            y={2}
                                            color="#ffffff"
                                            svgCircleProps={{
                                                fill: "#ffffff",
                                                stroke: "#c025eb",
                                                strokeWidth: 2,
                                                r: 5,
                                            }}
                                        />
                                    </Mafs>

                                    <p className="text-center mt-3">
                                        <InlineMath math="\displaystyle f(x)=\frac{x^2-1}{x-1},\quad x \neq 1" />
                                    </p>
                                    <p className="text-center">
                                        <strong>Hole at (1, 2)</strong>
                                    </p>
                                </div>

                                <div className="col-12 col-md-4">
                                    <h5>2. Jump Discontinuity</h5>
                                    <p>
                                        A jump discontinuity occurs when the left and right sides
                                        of a graph approach different values at the same
                                        x-coordinate.
                                    </p>

                                    <Mafs height={250} viewBox={{ x: [-3, 3], y: [-3, 3] }} preserveAspectRatio={false} pan={false} >
                                        <Coordinates.Cartesian subdivisions={2} />

                                        <Plot.OfX
                                            y={(x) => x * 0.5 + 1}
                                            domain={[-10, 0]}
                                            color="#c025eb"
                                        />

                                        <Plot.OfX
                                            y={(x) => x * 0.5 - 1}
                                            domain={[0, 10]}
                                            color="#c025eb"
                                        />

                                        <Point
                                            x={0}
                                            y={1}
                                            color="#ffffff"
                                            svgCircleProps={{
                                                fill: "#ffffff",
                                                stroke: "#c025eb",
                                                strokeWidth: 2,
                                                r: 5,
                                            }}
                                        />

                                        <Point x={0} y={-1} color="#c025eb" />
                                    </Mafs>

                                    <p className="text-center mt-3">
                                        <ScrollMath math="f(x)=\begin{cases}\frac{x}{2}+1 & x<0\\ \frac{x}{2}-1 & x\geq 0\end{cases}"/>
                                    </p>
                                    <p className="text-center">
                                        <strong>Jump at x = 0</strong>
                                    </p>
                                </div>

                                <div className="col-12 col-md-4">
                                    <h5>3. Infinite Discontinuity</h5>
                                    <p>
                                        An infinite discontinuity occurs when a function
                                        approaches positive or negative infinity near a
                                        particular x-coordinate. This creates a vertical
                                        asymptote.
                                    </p>

                                    <Mafs height={250} viewBox={{ x: [-4, 4], y: [-4, 4] }} preserveAspectRatio={false} pan={false} >
                                        <Coordinates.Cartesian subdivisions={2} />

                                        <Plot.OfX
                                            y={(x) => 1 / x}
                                            domain={[-10, -0.15]}
                                            color="#c025eb"
                                        />

                                        <Plot.OfX
                                            y={(x) => 1 / x}
                                            domain={[0.15, 10]}
                                            color="#c025eb"
                                        />

                                        <Line.ThroughPoints
                                            point1={[0, -4]}
                                            point2={[0, 4]}
                                            color="#eb4325"
                                            style="dashed"
                                        />
                                    </Mafs>

                                    <p className="text-center mt-3">
                                        <InlineMath math="\displaystyle f(x)=\frac{1}{x}" />
                                    </p>
                                    <p className="text-center">
                                        <strong>Vertical asymptote at x = 0</strong>
                                    </p>
                                </div>
                            </div>

                            <hr />

                            <h4>Introduction to Limits</h4>

                            <p>
                                A limit describes the value that a function approaches as its input
                                gets closer to a particular number. We write this using limit notation:
                            </p>

                            <div className="text-center my-3">
                                <InlineMath math="\displaystyle \lim_{x\to a}f(x)=L" />
                            </div>

                            <p>
                                This reads as "the limit of f(x) as x approaches a equals L." It means that as <InlineMath math="x" /> gets
                                closer to <InlineMath math="a" />, the output of the function gets closer to <InlineMath math="L" />.
                            </p>

                            <h5>Example</h5>

                            <p>Consider the function:</p>

                            <div className="text-center my-3">
                                <InlineMath math="f(x)=x^2+1" />
                            </div>

                            <p>
                                As <InlineMath math="x" /> approaches 2, the function approaches 5:
                            </p>

                            <div className="text-center my-3">
                                <ScrollMath math="\lim_{x\to 2}(x^2+1)=2^2+1=5" />
                            </div>

                            <p>
                                Limits are especially useful when studying discontinuities because
                                they let us examine what a function approaches, even if the function
                                is not defined at that exact point.
                            </p>

                            <h5>One-Sided Limits</h5>

                            <p>
                                We can also examine limits from either side of a point:
                            </p>

                            <ul>
                                <li>
                                    Left-hand limit: <InlineMath math="\displaystyle \lim_{x\to a^-}f(x)" />, approaching <InlineMath math="a" /> from the left.
                                </li>
                                <li>
                                    Right-hand limit: <InlineMath math="\displaystyle \lim_{x\to a^+}f(x)" />, approaching <InlineMath math="a" /> from the right.
                                </li>
                            </ul>

                            <p>
                                A two-sided limit exists only when both one-sided limits exist and
                                are equal:
                            </p>

                            <div className="text-center my-3">
                                <ScrollMath math="\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)" />
                            </div>

                            <p>
                                This is important for identifying jump discontinuities, where the
                                left-hand and right-hand limits are different.
                            </p>

                            <h4>When is a Function Continuous?</h4>

                            <p>
                                A function is continuous at a point <InlineMath math="x=a" /> when all three of the following conditions are satisfied:
                            </p>

                            <ol>
                                <li>
                                    <InlineMath math="f(a)" /> is defined.
                                </li>
                                <li>
                                    <InlineMath math="\lim_{x\to a}f(x)" /> exists.
                                </li>
                                <li>
                                    <InlineMath math="\lim_{x\to a}f(x)=f(a)" />.
                                </li>
                            </ol>

                            <PracticeSection
                                id="continuity-1"
                                problems={[
                                    {
                                        prompt: <>Identify the type of discontinuity at <InlineMath math="x=2" /> for <ScrollMath math="f(x)=\frac{x^2-4}{x-2}" />, where <InlineMath math="x \neq 2" />.</>,
                                        solution: <>Removable discontinuity (hole). Factoring gives <InlineMath math="f(x)=x+2" />, so the hole is at <InlineMath math="(2,4)" />.</>,
                                    },
                                    {
                                        prompt: <>Identify the type of discontinuity at <InlineMath math="x=0" /> for the function <ScrollMath math="f(x)=\begin{cases}x+2 & x<0\\ x-2 & x\geq 0\end{cases}" />.</>,
                                        solution: <>Jump discontinuity. The left-hand limit is <InlineMath math="2" />, while the right-hand limit is <InlineMath math="-2" />.</>,
                                    },
                                    {
                                        prompt: <>Identify the type of discontinuity at <InlineMath math="x=3" /> for <ScrollMath math="f(x)=\frac{1}{x-3}" />.</>,
                                        solution: <>Infinite discontinuity. There is a vertical asymptote at <InlineMath math="x=3" />.</>,
                                    },
                                    {
                                        prompt: <>Is <ScrollMath math="f(x)=x^2+3x-1" /> continuous at <InlineMath math="x=2" />?</>,
                                        solution: <>Yes. Polynomial functions are continuous for all real numbers. Also, <InlineMath math="f(2)=9" />.</>,
                                    },
                                    {
                                        prompt: <>Evaluate: <InlineMath math="\displaystyle\lim_{x\to 2}(x+5)" /></>,
                                        solution: <InlineMath math="2+5=7" />,
                                    },
                                    {
                                        prompt: <>Evaluate: <InlineMath math="\displaystyle\lim_{x\to 3}(x^2+2x)" /></>,
                                        solution: <InlineMath math="3^2+2(3)=15" />,
                                    },
                                    {
                                        prompt: <>Evaluate: <InlineMath math="\displaystyle\lim_{x\to -2}(x^2-4x+1)" /></>,
                                        solution: <InlineMath math="(-2)^2-4(-2)+1=13" />,
                                    },
                                    {
                                        prompt: <>Evaluate: <InlineMath math="\displaystyle\lim_{x\to 4}\frac{x^2-16}{x-4}" /></>,
                                        solution: <InlineMath math="\lim_{x\to 4}(x+4)=8" />,
                                    },
                                    {
                                        prompt: <>Evaluate the one-sided limits: <ScrollMath math="f(x)=\begin{cases}x+2 & x<1\\ 2x+1 & x\geq 1\end{cases}" />. Find <ScrollMath math="\displaystyle\lim_{x\to 1^-}f(x)" /> and <ScrollMath math="\displaystyle\lim_{x\to 1^+}f(x)" />. Does the two-sided limit exist?</>,
                                        solution: <><ScrollMath math="\lim_{x\to 1^-}f(x)=3" /> and <ScrollMath math="\lim_{x\to 1^+}f(x)=3" />. Yes, the two-sided limit exists and equals <InlineMath math="3" />.</>,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section1-3" className="mt-2">
                        <h3>Increasing/Decreasing</h3>

                        <div className="mx-5">
                            <p>
                                A function can increase or decrease as we move from left to right
                                along its graph.
                            </p>

                            <ul>
                                <li>
                                    <strong>Increasing:</strong> As <InlineMath math="x" /> increases,
                                    <InlineMath math="f(x)" /> also increases. The graph moves upward.
                                </li>
                                <li>
                                    <strong>Decreasing:</strong> As <InlineMath math="x" /> increases,
                                    <InlineMath math="f(x)" /> decreases. The graph moves downward.
                                </li>
                                <li>
                                    <strong>Constant:</strong> The function's output stays the same
                                    as <InlineMath math="x" /> increases. The graph is horizontal.
                                </li>
                            </ul>

                            <h5>Example</h5>
                            <p>Consider the function <ScrollMath math="f(x)=x^2" />:</p>

                            <Mafs height={250} viewBox={{ x: [-4, 4], y: [-1, 4] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian subdivisions={2} />
                                <Plot.OfX y={(x) => x * x} color="#c025eb" />
                                <Point x={0} y={0} color="#eb4325" />
                            </Mafs>

                            <p>
                                This function is decreasing on <InlineMath math="(-\infty,0)" />
                                and increasing on <InlineMath math="(0,\infty)" />.
                            </p>

                            <p>
                                We describe increasing and decreasing intervals using the
                                x-values, not the y-values.
                            </p>

                            <PracticeSection
                                id="increasing-decreasing-practice"
                                problems={[
                                    {
                                        prompt: <>Is <ScrollMath math="f(x)=2x+3" /> increasing or decreasing?</>,
                                        solution: <>Increasing. Its slope is positive.</>,
                                    },
                                    {
                                        prompt: <>Is <ScrollMath math="f(x)=-3x+5" /> increasing or decreasing?</>,
                                        solution: <>Decreasing. Its slope is negative.</>,
                                    },
                                    {
                                        prompt: <>On what intervals is <ScrollMath math="f(x)=x^2" /> decreasing and increasing?</>,
                                        solution: <>Decreasing on <InlineMath math="(-\infty,0)" /> and increasing on <InlineMath math="(0,\infty)" />.</>,
                                    },
                                    {
                                        prompt: <>On what intervals is <ScrollMath math="f(x)=-(x-2)^2+4" /> increasing and decreasing?</>,
                                        solution: <>Increasing on <InlineMath math="(-\infty,2)" /> and decreasing on <InlineMath math="(2,\infty)" />.</>,
                                    },
                                    {
                                        prompt: <>Is <InlineMath math="f(x)=7" /> increasing, decreasing, or constant?</>,
                                        solution: <>Constant. Its output is always 7.</>,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section1-4" className="mt-2">
                        <h3>Boundaries</h3>

                        <div className="mx-5">
                            <p>
                                The boundaries of a function describe the limits of its domain
                                (possible x-values) and range (possible y-values). These boundaries
                                tell us where a function starts, ends, or where certain values are
                                excluded.
                            </p>

                            <h4>Domain Boundaries</h4>

                            <p>
                                The <strong>domain</strong> is the set of all possible input values
                                (x-values) of a function. When looking at a graph, the domain
                                extends from the leftmost point to the rightmost point.
                            </p>

                            <p>
                                Pay attention to the endpoints:
                            </p>

                            <ul>
                                <li>
                                    A <strong>closed circle</strong> means the endpoint is included.
                                </li>
                                <li>
                                    An <strong>open circle</strong> means the endpoint is excluded.
                                </li>
                                <li>
                                    An arrow means the graph continues indefinitely.
                                </li>
                            </ul>

                            <h5>Example 1: Closed Endpoints</h5>

                            <p>
                                Consider a function whose graph begins at <InlineMath math="x=-2" />
                                {" "}and ends at <InlineMath math="x=4" />, with both endpoints
                                included.
                            </p>

                            <Mafs height={220} viewBox={{ x: [-4, 6], y: [-1, 5] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Line.Segment point1={[-2, 1]} point2={[4, 4]} />
                                <Point x={-2} y={1} />
                                <Point x={4} y={4} />
                            </Mafs>

                            <p>
                                The domain is <InlineMath math="[-2,4]" /> because both endpoints
                                are included <i>(solid)</i>.
                            </p>

                            <h5>Example 2: Open Endpoints</h5>

                            <p>
                                Now consider a graph that begins at <InlineMath math="x=-2" />
                                {" "}and ends at <InlineMath math="x=4" />, but neither endpoint
                                is included.
                            </p>

                            <Mafs height={220} viewBox={{ x: [-4, 6], y: [-1, 5] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Line.Segment point1={[-2, 1]} point2={[4, 4]} />
                                <Point x={-2} y={1} color="" svgCircleProps={{
                                    r: 6, // Default radius in Mafs is 6
                                    fill: "var(--mafs-bg)", // Matches canvas background
                                    stroke: Theme.foreground,
                                    strokeWidth: 2,
                                }} />
                                <Point x={4} y={4} color="" svgCircleProps={{
                                    r: 6, // Default radius in Mafs is 6
                                    fill: "var(--mafs-bg)", // Matches canvas background
                                    stroke: Theme.foreground,
                                    strokeWidth: 2,
                                }} />
                            </Mafs>

                            <p>
                                The domain is <InlineMath math="(-2,4)" /> because neither endpoint
                                is included <i>(hollow)</i>.
                            </p>

                            <h5>Example 3: An Unbounded Domain</h5>

                            <p>
                                A graph with an arrow continuing to the right has no rightmost
                                boundary. For example, consider <InlineMath math="f(x)=x^2" />.
                            </p>

                            <Mafs height={220} viewBox={{ x: [-4, 4], y: [-1, 20] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian yAxis={{ lines: 4 }} />
                                <Plot.OfX y={(x) => x * x} />
                            </Mafs>

                            <p>
                                The graph continues forever in both horizontal directions, so its
                                domain is <InlineMath math="(-\infty,\infty)" />.
                            </p>

                            <h4>Range Boundaries</h4>

                            <p>
                                The <strong>range</strong> is the set of all possible output values
                                (y-values) of a function. When looking at a graph, the range extends
                                from the lowest point to the highest point.
                            </p>

                            <h5>Example 4: Finding the Range</h5>

                            <p>
                                Consider the function <InlineMath math="f(x)=x^2" />. Its lowest
                                point is at <InlineMath math="(0,0)" />, and the graph extends
                                upward forever.
                            </p>

                            <Mafs height={220} viewBox={{ x: [-4, 4], y: [-2, 10] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(x) => x * x} />
                                <Point x={0} y={0} />
                            </Mafs>

                            <p>
                                The lowest output is <InlineMath math="0" />, and there is no
                                maximum output. Therefore, the range is
                                <InlineMath math="[0,\infty)" />.
                            </p>

                            <h5>Example 5: A Function With a Maximum</h5>

                            <p>
                                Consider <InlineMath math="f(x)=-(x-1)^2+5" />. This parabola opens
                                downward, so its highest point is at <InlineMath math="(1,5)" />.
                            </p>

                            <Mafs height={220} viewBox={{ x: [-3, 5], y: [-5, 7] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(x) => -Math.pow(x - 1, 2) + 5} />
                                <Point x={1} y={5} />
                            </Mafs>

                            <p>
                                The maximum output is <InlineMath math="5" />, and the graph
                                continues downward forever. Its range is
                                <InlineMath math="(-\infty,5]" />.
                            </p>

                            <h4>Boundaries From Equations</h4>

                            <p>
                                Sometimes we need to find boundaries without being given a graph.
                                We can use the equation to determine which input and output values
                                are possible.
                            </p>

                            <ul>
                                <li>
                                    <strong>Square roots:</strong> The expression inside a square
                                    root must be greater than or equal to zero.
                                </li>
                                <li>
                                    <strong>Fractions:</strong> The denominator cannot equal zero.
                                </li>
                                <li>
                                    <strong>Quadratics:</strong> The vertex often determines the
                                    minimum or maximum output.
                                </li>
                            </ul>

                            <h5>Example 6: Square Root Boundary</h5>

                            <p>
                                Find the domain of <InlineMath math="f(x)=\sqrt{x-3}" />.
                            </p>

                            <p>
                                The expression inside the square root must be nonnegative:
                            </p>

                            <p className="text-center">
                                <InlineMath math="x-3\geq 0" />
                            </p>

                            <p>
                                Therefore, <InlineMath math="x\geq 3" />, giving us a domain of
                                <InlineMath math="[3,\infty)" />.
                            </p>

                            <h5>Example 7: Fraction Boundary</h5>

                            <p>
                                Find the domain of <ScrollMath math="f(x)=\frac{1}{x-2}" />.
                            </p>

                            <p>
                                The denominator cannot equal zero:
                            </p>

                            <p className="text-center">
                                <InlineMath math="x-2\neq 0" />
                            </p>

                            <p>
                                Therefore, <InlineMath math="x\neq 2" />. The domain is <InlineMath math="(-\infty,2)\cup(2,\infty)" />.
                            </p>

                            <PracticeSection
                                id="boundaries-practice"
                                problems={[
                                    {
                                        prompt: <>A graph starts at <InlineMath math="x=-3" /> with a closed circle and ends at <InlineMath math="x=5" /> with an open circle. Find its domain.</>,
                                        solution: <InlineMath math="[-3,5)" />,
                                    },
                                    {
                                        prompt: <>A graph has a lowest point at <InlineMath math="y=-2" /> and continues upward forever. The lowest point is included. Find its range.</>,
                                        solution: <InlineMath math="[-2,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the domain and range of <ScrollMath math="f(x)=x^2+4" />.</>,
                                        solution: <>Domain: <InlineMath math="(-\infty,\infty)" />. Range: <InlineMath math="[4,\infty)" />.</>,
                                    },
                                    {
                                        prompt: <>Find the domain of <ScrollMath math="f(x)=\sqrt{x+6}" />.</>,
                                        solution: <InlineMath math="[-6,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the domain of <ScrollMath math="f(x)=\frac{3}{x+4}" />.</>,
                                        solution: <InlineMath math="(-\infty,-4)\cup(-4,\infty)" />,
                                    },
                                    {
                                        prompt: <>Find the range of <ScrollMath math="f(x)=-(x-2)^2+7" />.</>,
                                        solution: <InlineMath math="(-\infty,7]" />,
                                    },
                                    {
                                        prompt: <>A graph begins at <InlineMath math="(-4,-1)" /> and ends at <InlineMath math="(3,6)" />. Both endpoints are closed. Find its domain and range boundaries.</>,
                                        solution: <>Domain: <InlineMath math="[-4,3]" />. Range: <InlineMath math="[-1,6]" />.</>,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section1-5" className="mt-2">
                        <h3>Extrema</h3>

                        <div className="mx-5">
                            <p>
                                Extrema are the highest and lowest values of a function.
                                There are two main types:
                            </p>

                            <ul>
                                <li>
                                    <strong>Maximum:</strong> The highest output value of a function
                                    within a given interval.
                                </li>
                                <li>
                                    <strong>Minimum:</strong> The lowest output value of a function
                                    within a given interval.
                                </li>
                            </ul>

                            <p>
                                Extrema can also be classified as local or absolute:
                            </p>

                            <ul>
                                <li>
                                    <strong>Local maximum/minimum:</strong> The highest or lowest
                                    point compared to nearby points.
                                </li>
                                <li>
                                    <strong>Absolute maximum/minimum:</strong> The highest or lowest
                                    point across the entire domain.
                                </li>
                            </ul>

                            <h5>Example</h5>
                            <p>
                                Consider <ScrollMath math="f(x)=(x-2)^2-3" />:
                            </p>

                            <Mafs height={250} viewBox={{ x: [-2, 6], y: [-5, 16] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian subdivisions={2} yAxis={{ lines: 4 }} />
                                <Plot.OfX y={(x) => (x - 2) ** 2 - 3} color="#c025eb" />
                                <Point x={2} y={-3} color="#eb4325" />
                            </Mafs>

                            <p>
                                The function has an absolute minimum at <InlineMath math="(2,-3)" />.
                                It has no absolute maximum because the graph continues upward
                                indefinitely.
                            </p>

                            <PracticeSection
                                id="extrema-practice"
                                problems={[
                                    {
                                        prompt: <>Find the minimum value of <ScrollMath math="f(x)=x^2+4" />.</>,
                                        solution: <>The minimum value is <InlineMath math="4" />, occurring at <InlineMath math="x=0" />.</>,
                                    },
                                    {
                                        prompt: <>Find the maximum value of <ScrollMath math="f(x)=-(x-3)^2+7" />.</>,
                                        solution: <>The maximum value is <InlineMath math="7" />, occurring at <InlineMath math="x=3" />.</>,
                                    },
                                    {
                                        prompt: <>Does <ScrollMath math="f(x)=x^2" /> have an absolute maximum over all real numbers?</>,
                                        solution: <>No. The function increases without bound as <InlineMath math="x" /> moves away from zero.</>,
                                    },
                                    {
                                        prompt: <>Find the vertex and identify whether it is a maximum or minimum: <ScrollMath math="f(x)=-2(x+1)^2+5" />.</>,
                                        solution: <>Vertex: <InlineMath math="(-1,5)" />. It is an absolute maximum because the parabola opens downward.</>,
                                    },
                                    {
                                        prompt: <>A function has a highest output of 12 and a lowest output of -4. Identify its absolute maximum and minimum values.</>,
                                        solution: <>Absolute maximum: <InlineMath math="12" />. Absolute minimum: <InlineMath math="-4" />.</>,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section1-6" className="mt-2">
                        <h3>Asymptotes</h3>

                        <div className="mx-5">
                            <p>
                                An asymptote is a line that a graph approaches as it continues
                                toward a particular value or direction. There are three common
                                types of asymptotes.
                            </p>

                            <h5>1. Vertical Asymptotes</h5>
                            <p>
                                A vertical asymptote occurs when a function approaches positive
                                or negative infinity near a particular x-value.
                            </p>

                            <div className="text-center my-2">
                                <InlineMath math="f(x)=\frac{1}{x}" />
                            </div>

                            <Mafs height={420} viewBox={{ x: [-10, 10], y: [-10, 10] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian subdivisions={2} />
                                <Plot.OfX y={(x) => 1 / x} domain={[-20, 0.01]} color="#c025eb" />
                                <Plot.OfX y={(x) => 1 / x} domain={[0.01, 20]} color="#c025eb" />
                                <Line.ThroughPoints point1={[0, -4]} point2={[0, 4]} color="#eb4325" style="dashed" />
                            </Mafs>

                            <p className="text-center">
                                Vertical asymptote: <InlineMath math="x=0" />
                            </p>

                            <h5>2. Horizontal Asymptotes</h5>
                            <p>
                                A horizontal asymptote describes the y-value that a function
                                approaches as <InlineMath math="x" /> moves toward positive or
                                negative infinity.
                            </p>

                            <div className="text-center my-2">
                                <InlineMath math="f(x)=\frac{1}{x}+2" />
                            </div>

                            <Mafs height={320} viewBox={{ x: [-5, 5], y: [-2, 6] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian subdivisions={2} />
                                <Plot.OfX y={(x) => 1 / x + 2} domain={[-10, -0.01]} color="#c025eb" />
                                <Plot.OfX y={(x) => 1 / x + 2} domain={[0.01, 10]} color="#c025eb" />
                                <Line.ThroughPoints point1={[-5, 2]} point2={[5, 2]} color="#eb4325" style="dashed" />
                            </Mafs>

                            <p className="text-center">
                                Horizontal asymptote: <InlineMath math="y=2" />
                            </p>

                            <h5>3. Slant (Oblique) Asymptotes</h5>
                            <p>
                                A slant asymptote is a diagonal line that a function approaches
                                as <InlineMath math="x" /> moves toward positive or negative
                                infinity.
                            </p>

                            <div className="text-center my-2">
                                <InlineMath math="f(x)=x+\frac{1}{x}" />
                            </div>

                            <Mafs height={320} viewBox={{ x: [-5, 5], y: [-5, 5] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian subdivisions={2} />
                                <Plot.OfX y={(x) => x + 1 / x} domain={[-15, -0.02]} color="#c025eb" />
                                <Plot.OfX y={(x) => x + 1 / x} domain={[0.02, 15]} color="#c025eb" />
                                <Plot.OfX y={(x) => x} color="#eb4325" />
                            </Mafs>

                            <p className="text-center">
                                Slant asymptote: <InlineMath math="y=x" />
                            </p>

                            <PracticeSection
                                id="asymptotes-practice"
                                problems={[
                                    {
                                        prompt: <>Find the vertical asymptote of <InlineMath math="f(x)=\frac{1}{x-4}" />.</>,
                                        solution: <InlineMath math="x=4" />,
                                    },
                                    {
                                        prompt: <>Find the vertical asymptote of <InlineMath math="f(x)=\frac{3}{x+2}" />.</>,
                                        solution: <InlineMath math="x=-2" />,
                                    },
                                    {
                                        prompt: <>Find the horizontal asymptote of <InlineMath math="f(x)=\frac{1}{x}+5" />.</>,
                                        solution: <InlineMath math="y=5" />,
                                    },
                                    {
                                        prompt: <>Find the horizontal asymptote of <InlineMath math="f(x)=\frac{2x+1}{x+3}" />.</>,
                                        solution: <InlineMath math="y=2" />,
                                    },
                                    {
                                        prompt: <>Identify the slant asymptote of <InlineMath math="f(x)=x+\frac{2}{x}" />.</>,
                                        solution: <InlineMath math="y=x" />,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section2" className="mt-2">
                        <h2>12-Basic Functions</h2>

                        <div className="row g-3 mx-2">
                            {[
                                { name: "Identity", equation: "f(x)=x", graph: (x: number) => x, range: [-4, 4] as [number, number] },
                                { name: "Square", equation: "f(x)=x^2", graph: (x: number) => x ** 2, range: [-1, 8] as [number, number] },
                                { name: "Cube", equation: "f(x)=x^3", graph: (x: number) => x ** 3, range: [-8, 8] as [number, number] },
                                { name: "Square Root", equation: "f(x)=\\sqrt{x}", graph: (x: number) => Math.sqrt(x), range: [-1, 4] as [number, number] },
                                { name: "Natural Logarithm", equation: "f(x)=\\ln(x)", graph: (x: number) => Math.log(x), range: [-4, 4] as [number, number] },
                                { name: "Reciprocal", equation: "f(x)=\\frac{1}{x}", graph: (x: number) => 1 / x, range: [-4, 4] as [number, number] },
                                { name: "Exponential", equation: "f(x)=e^x", graph: (x: number) => Math.exp(x), range: [-1, 8] as [number, number] },
                                { name: "Sine", equation: "f(x)=\\sin(x)", graph: (x: number) => Math.sin(x), range: [-2, 2] as [number, number] },
                                { name: "Cosine", equation: "f(x)=\\cos(x)", graph: (x: number) => Math.cos(x), range: [-2, 2] as [number, number] },
                                { name: "Greatest Integer", equation: "f(x)=\\lfloor x\\rfloor", graph: (x: number) => Math.floor(x), range: [-4, 4] as [number, number], steps: true },
                                { name: "Absolute Value", equation: "f(x)=|x|", graph: (x: number) => Math.abs(x), range: [-1, 5] as [number, number] },
                                { name: "Logistic", equation: "f(x)=\\frac{1}{1+e^{-x}}", graph: (x: number) => 1 / (1 + Math.exp(-x)), range: [-0.1, 1.1] as [number, number] },
                            ].map((func) => (
                                <div className="col-12 col-md-6 col-lg-4" key={func.name}>
                                    <div className="card h-100 shadow-sm">
                                        <div className="card-body text-center">
                                            <h5 className="card-title">{func.name}</h5>
                                            <ScrollMath math={func.equation} />

                                            <Mafs
                                                height={180}
                                                viewBox={{ x: [-4, 4], y: func.range }}
                                                pan={false}
                                            >
                                                <Coordinates.Cartesian />
                                                {func.steps ? <GreatestIntegerPlot /> : <Plot.OfX y={func.graph} />}
                                            </Mafs>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section id="section3" className="mt-2">
                        <h2>Building Functions from Functions</h2>

                        <p>
                            We can use existing functions to create other unique functions. By
                            combining two or more functions, we can build new functions using
                            addition, subtraction, multiplication, division, and composition.
                            We can also work backwards by breaking a function into simpler
                            functions. This process is called <strong>function decomposition</strong>.
                        </p>

                        <div className="mx-3">
                            <h4>Operations on Functions</h4>

                            <p>
                                Suppose we have two functions, <InlineMath math="f(x)" /> and <InlineMath math="g(x)" />. We can
                                combine them using the following operations:
                            </p>

                            <div className="table-responsive mb-3">
                                <table className="table table-bordered text-center align-middle text-nowrap mb-0">
                                    <thead>
                                        <tr><th>Operation</th><th>Expression</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Sum</td><td><ScrollMath math="(f + g)(x) = f(x) + g(x)" /></td></tr>
                                        <tr><td>Difference</td><td><ScrollMath math="(f - g)(x) = f(x) - g(x)" /></td></tr>
                                        <tr><td>Product</td><td><ScrollMath math="(fg)(x) = f(x) \cdot g(x)" /></td></tr>
                                        <tr><td>Quotient</td><td><ScrollMath math="\left( \frac{f}{g} \right)(x) = \frac{f(x)}{g(x)}" /></td></tr>
                                        <tr><td>Composition</td><td><ScrollMath math="(f \circ g)(x) = f(g(x))" /></td></tr>
                                    </tbody>
                                </table>
                            </div>

                            <h5>Example</h5>
                            <p>
                                For the first four operations, we simply apply the operation to
                                the outputs of the two functions. For example, if
                                <ScrollMath math="f(x) = x^2 \text{ and } g(x) = 3x + 1" />, then:
                            </p>

                            <ul>
                                <li>
                                    Sum: <ScrollMath math="(f+g)(x) = x^2 + 3x + 1" />
                                </li>
                                <li>
                                    Difference: <ScrollMath math="(f-g)(x) = x^2 - 3x - 1" />
                                </li>
                                <li>
                                    Product: <ScrollMath math="(fg)(x) = x^2(3x+1) = 3x^3+x^2" />
                                </li>
                                <li>
                                    Quotient: <ScrollMath math="\left(\frac{f}{g}\right)(x) = \frac{x^2}{3x+1}" />
                                </li>
                            </ul>

                            <p>
                                When using the quotient operation, remember that the denominator
                                cannot equal zero. In this example, <ScrollMath math="3x+1 \neq 0" />,
                                so <ScrollMath math="x \neq -\frac{1}{3}" />.
                            </p>

                            <h4>Function Composition</h4>

                            <p>
                                Function composition is slightly different from the other
                                operations. Instead of combining the outputs directly, we use
                                the output of one function as the input of another.
                            </p>

                            <p>
                                The expression <ScrollMath math="(f \circ g)(x)" /> means that
                                we evaluate <InlineMath math="g(x)" /> first, then use that
                                result as the input to <InlineMath math="f(x)" />.
                            </p>

                            <p className="text-center">
                                <ScrollMath math="(f \circ g)(x) = f(g(x))" />
                            </p>

                            <p>
                                Using our previous functions:
                                <ScrollMath math="f(x)=x^2 \text{ and } g(x)=3x+1" />, we get:
                            </p>

                            <ol>
                                <li>
                                    Start with the inside function:
                                    <ScrollMath math="g(x)=3x+1" />.
                                </li>
                                <li>
                                    Substitute it into <ScrollMath math="f(x)=x^2" />:
                                    <ScrollMath math="f(g(x))=(3x+1)^2" />.
                                </li>
                                <li>
                                    Expand:
                                    <ScrollMath math="(f \circ g)(x)=9x^2+6x+1" />.
                                </li>
                            </ol>

                            <p>
                                <strong>Order matters!</strong> In general,
                                <InlineMath math="f(g(x))" /> is not the same as <InlineMath math="g(f(x))" />.
                                Always evaluate the inside function first.
                            </p>

                            <h4>Function Decomposition</h4>

                            <p>
                                Function decomposition is the reverse of composition. Instead
                                of combining simpler functions into one function, we break a
                                more complicated function into two or more simpler functions.
                            </p>

                            <p>
                                For example, consider:
                            </p>

                            <p className="text-center">
                                <ScrollMath math="h(x)=(3x+1)^2" />
                            </p>

                            <p>
                                We can break this into two functions:
                            </p>

                            <ul>
                                <li><ScrollMath math="g(x)=3x+1" /> (the inside function)</li>
                                <li><ScrollMath math="f(x)=x^2" /> (the outside function)</li>
                            </ul>

                            <p>
                                Composing them gives us our original function:
                            </p>

                            <p className="text-center">
                                <ScrollMath math="f(g(x))=(3x+1)^2=h(x)" />
                            </p>

                            <p>
                                There can be multiple valid ways to decompose a function. The
                                goal is to identify simpler functions that, when composed
                                together, produce the original function.
                            </p>

                            <PracticeSection
                                id="building-functions-practice"
                                problems={[
                                    {
                                        prompt: <>Given <ScrollMath math="f(x)=2x+3" /> and <ScrollMath math="g(x)=x^2" />, find <ScrollMath math="(f+g)(x)" />.</>,
                                        solution: <ScrollMath math="x^2+2x+3" />,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="f(x)=x^2+4" /> and <ScrollMath math="g(x)=3x-2" />, find <ScrollMath math="(f-g)(x)" />.</>,
                                        solution: <ScrollMath math="x^2-3x+6" />,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="f(x)=x+5" /> and <ScrollMath math="g(x)=2x-1" />, find <ScrollMath math="(fg)(x)" />.</>,
                                        solution: <ScrollMath math="2x^2+9x-5" />,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="f(x)=x^2-9" /> and <ScrollMath math="g(x)=x-3" />, find <ScrollMath math="\left(\frac{f}{g}\right)(x)" /> and state any restriction.</>,
                                        solution: <> <ScrollMath math="x+3" />, where <ScrollMath math="x\neq 3" />.</>,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="f(x)=x^2" /> and <ScrollMath math="g(x)=x+4" />, find <ScrollMath math="(f\circ g)(x)" />.</>,
                                        solution: <ScrollMath math="(x+4)^2=x^2+8x+16" />,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="f(x)=3x-2" /> and <ScrollMath math="g(x)=x^2+1" />, find <ScrollMath math="(g\circ f)(x)" />.</>,
                                        solution: <ScrollMath math="(3x-2)^2+1=9x^2-12x+5" />,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="f(x)=x+6" /> and <ScrollMath math="g(x)=2x" />, find <ScrollMath math="(f\circ g)(3)" />.</>,
                                        solution: <ScrollMath math="f(g(3))=f(6)=12" />,
                                    },
                                    {
                                        prompt: <>Decompose <ScrollMath math="h(x)=(x-5)^3" /> into two functions <ScrollMath math="f" /> and <ScrollMath math="g" /> such that <ScrollMath math="h(x)=f(g(x))" />.</>,
                                        solution: <> <ScrollMath math="g(x)=x-5" /> and <ScrollMath math="f(x)=x^3" />.</>,
                                    },
                                    {
                                        prompt: <>Decompose <ScrollMath math="h(x)=\sqrt{4x+7}" /> into two functions <ScrollMath math="f" /> and <ScrollMath math="g" /> such that <ScrollMath math="h(x)=f(g(x))" />.</>,
                                        solution: <> <ScrollMath math="g(x)=4x+7" /> and <ScrollMath math="f(x)=\sqrt{x}" />.</>,
                                    },
                                    {
                                        prompt: <>Decompose <ScrollMath math="h(x)=\frac{1}{(2x+3)^2}" display /> into three functions <InlineMath math="f" />, <InlineMath math="g" />, and <InlineMath math="k" /> such that <ScrollMath math="h(x)=f(g(k(x)))" />.</>,
                                        solution: <> <ScrollMath math="k(x)=2x+3" />, <ScrollMath math="g(x)=x^2" />, and <ScrollMath math="f(x)=\frac{1}{x}" />.</>,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section4" className="mt-2">
                        <h2>Parametric Relations and Inverses</h2>

                        <p>
                            Functions can be represented in different ways. Two useful ways
                            are parametric relations and inverse relations. Parametric equations
                            describe how coordinates change based on a parameter, while inverse
                            relations reverse the inputs and outputs of an existing relation.
                        </p>

                        <div className="mx-3">
                            <h4>Parametric Relations</h4>

                            <p>
                                A parametric relation describes the coordinates of a point using
                                a third variable called a <strong>parameter</strong>, commonly
                                represented by <InlineMath math="t" />. Instead of defining <InlineMath math="y" /> directly
                                in terms of <InlineMath math="x" />, we define both coordinates independently:
                            </p>

                            <p className="text-center">
                                <InlineMath math="x=f(t)" />
                                <br />
                                <InlineMath math="y=g(t)" />
                            </p>

                            <p>
                                As the parameter changes, both <InlineMath math="x" /> and <InlineMath math="y" /> change,
                                creating points on a graph. The parameter can represent time, distance, or simply a value
                                used to generate coordinates.
                            </p>

                            <h5>Example 1: A Straight Line</h5>

                            <p>
                                Consider the parametric equations:
                            </p>

                            <p className="text-center">
                                <InlineMath math="x=t" />
                                <br />
                                <InlineMath math="y=2t+1" />
                            </p>

                            <p>
                                We can create a table of values by choosing different values
                                for <InlineMath math="t" />:
                            </p>

                            <div className="table-responsive mb-3">
                                <table className="table table-bordered text-center align-middle text-nowrap mb-0">
                                    <thead>
                                        <tr>
                                            <th><ScrollMath math="t" /></th>
                                            <th><ScrollMath math="x=t" /></th>
                                            <th><ScrollMath math="y=2t+1" /></th>
                                            <th>Point</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr><td><ScrollMath math="-2" /></td><td><ScrollMath math="-2" /></td><td><ScrollMath math="-3" /></td><td><ScrollMath math="(-2,-3)" /></td></tr>
                                        <tr><td><ScrollMath math="-1" /></td><td><ScrollMath math="-1" /></td><td><ScrollMath math="-1" /></td><td><ScrollMath math="(-1,-1)" /></td></tr>
                                        <tr><td><ScrollMath math="0" /></td><td><ScrollMath math="0" /></td><td><ScrollMath math="1" /></td><td><ScrollMath math="(0,1)" /></td></tr>
                                        <tr><td><ScrollMath math="1" /></td><td><ScrollMath math="1" /></td><td><ScrollMath math="3" /></td><td><ScrollMath math="(1,3)" /></td></tr>
                                        <tr><td><ScrollMath math="2" /></td><td><ScrollMath math="2" /></td><td><ScrollMath math="5" /></td><td><ScrollMath math="(2,5)" /></td></tr>
                                    </tbody>
                                </table>
                            </div>

                            <Mafs height={440} viewBox={{ x: [-4, 4], y: [-5, 6] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(x) => 2 * x + 1} />
                                <Point color="#e54013" x={-2} y={-3} />
                                <Point color="#e54013" x={-1} y={-1} />
                                <Point color="#e54013" x={0} y={1} />
                                <Point color="#e54013" x={1} y={3} />
                                <Point color="#e54013" x={2} y={5} />
                            </Mafs>

                            <p>
                                Since <InlineMath math="x=t" />, we can replace
                                <InlineMath math="t" /> with <InlineMath math="x" /> in the
                                second equation. This gives us:
                            </p>

                            <p className="text-center">
                                <InlineMath math="y=2x+1" />
                            </p>

                            <p>
                                This means the parametric equations describe the same straight
                                line as the function <InlineMath math="y=2x+1" />.
                            </p>

                            <h5>Example 2: A Circle</h5>

                            <p>
                                Parametric equations can also describe shapes that cannot be
                                represented by a single function of <InlineMath math="x" />.
                                For example, a circle with radius 2 centered at the origin can
                                be described using:
                            </p>

                            <p className="text-center">
                                <InlineMath math="x=2 cos(t)" />
                                <br />
                                <InlineMath math="y=2 sin(t)" />
                            </p>

                            <p>
                                As <InlineMath math="t" /> changes from <InlineMath math="0" /> to <InlineMath math="2\pi" />, the point travels around the circle.
                            </p>

                            <ParametricCircle
                                xy={t => [2 * Math.cos(t), 2 * Math.sin(t)]}
                                tRange={[0, 2 * Math.PI]}
                                viewBox={{ x: [-3, 3], y: [-3, 3] }}
                                xTex="2\\cos(t)"
                                yTex="2\\sin(t)"
                            />
                            <div className="mx-auto mt-2 mb-3 text-center" style={{ maxWidth: 600 }}>
                                <i>
                                    The slider covers the interval <InlineMath math="[0, 2\pi]" />. Values are
                                    rounded to two decimal places, which may cause small visual error when
                                    resolving the max-value.
                                </i>
                            </div>

                            <p>
                                Notice that a circle is not a function of <InlineMath math="x" /> because
                                some vertical lines intersect the circle twice. However,
                                it can still be represented using parametric equations.
                            </p>

                            <h4>Inverse Relations</h4>

                            <p>
                                An inverse relation reverses the inputs and outputs of an
                                original relation. In other words, the <InlineMath math="x" /> and <InlineMath math="y" /> coordinates switch places.
                            </p>

                            <p className="text-center">
                                <InlineMath math="(x,y) \longrightarrow (y,x)" />
                            </p>

                            <p>
                                To find an inverse relation algebraically:
                            </p>

                            <ol>
                                <li>Replace <InlineMath math="f(x) \text{ with } y" />.</li>
                                <li>Switch every <InlineMath math="x" /> and <InlineMath math="y" />.</li>
                                <li>Solve the equation for <InlineMath math="y" /> if possible.</li>
                            </ol>

                            <h5>Example 3: Finding an Inverse</h5>

                            <p>
                                Find the inverse relation of:
                            </p>

                            <p className="text-center">
                                <ScrollMath math="f(x)=2x+3" />
                            </p>

                            <ol>
                                <li>
                                    Replace <InlineMath math="f(x)" /> with <InlineMath math="y" />:
                                    <p className="text-center"><ScrollMath math="y=2x+3" /></p>
                                </li>
                                <li>
                                    Switch <InlineMath math="x" /> and <InlineMath math="y" />:
                                    <p className="text-center"><ScrollMath math="x=2y+3" /></p>
                                </li>
                                <li>
                                    Solve for <InlineMath math="y" />:
                                    <p className="text-center"><ScrollMath math="y=\frac{x-3}{2}" /></p>
                                </li>
                            </ol>

                            <p>
                                Therefore, the inverse is:
                            </p>

                            <p className="text-center">
                                <ScrollMath math="\displaystyle f^{-1}(x)=\frac{x-3}{2}" />
                            </p>

                            <h4>Graphs of Inverse Relations</h4>

                            <p>
                                The graph of an inverse relation is a reflection of the original
                                relation across the line <InlineMath math="y=x" />. This happens
                                because every point <InlineMath math="(a,b)" /> becomes <InlineMath math="(b,a)" />.
                            </p>

                            <Mafs height={260} viewBox={{ x: [-4, 5], y: [-4, 5] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.OfX color="#fe0000" y={(x) => 2 * x + 1} />
                                <Plot.OfX color="#129a38" y={(x) => (x - 1) / 2} />
                                <Plot.OfX style="dashed" y={(x) => x} />
                            </Mafs>

                            <p>
                                In this example, the original function is <ScrollMath math="f(x)=2x+1" /> (<span style={{ "color": "red" }}>red</span>), and
                                its inverse is <ScrollMath math="f^{-1}(x)=\frac{x-1}{2}" /> (<span style={{ "color": "green" }}>green</span>).
                                The line <InlineMath math="y=x" /> (dashed) shows the axis of reflection.
                            </p>

                            <h4>Inverse Functions</h4>

                            <p>
                                Although every function has an inverse relation, not every
                                function has an inverse that is also a function.
                            </p>

                            <p>
                                For an inverse to be a function, the original function must
                                pass the <strong>Horizontal Line Test</strong>. This means
                                every horizontal line can intersect the graph at most once.
                            </p>

                            <p>
                                This is similar to the Vertical Line Test, but instead of
                                checking whether each input has only one output, we check
                                whether each output comes from only one input.
                            </p>

                            <h5>Example 4: A Function With an Inverse Function</h5>

                            <p>
                                Consider <ScrollMath math="f(x)=x^3" />. Since it is always
                                increasing, every horizontal line intersects its graph at
                                most once. Its inverse is:
                            </p>

                            <p className="text-center">
                                <ScrollMath math="f^{-1}(x)=\sqrt[3]{x}" />
                            </p>

                            <h5>Example 5: A Function Without an Inverse Function</h5>

                            <p>
                                Consider <ScrollMath math="f(x)=x^2" />. A horizontal line
                                above the x-axis intersects this graph twice. Therefore,
                                it fails the Horizontal Line Test.
                            </p>

                            <p>
                                Its inverse relation is <ScrollMath math="y=\pm\sqrt{x}" />,
                                which is not a function because some inputs have two outputs.
                            </p>

                            <p>
                                However, if we restrict the original domain to <InlineMath math="x \geq 0" />,
                                its inverse becomes <ScrollMath math="f^{-1}(x)=\sqrt{x}" />, which is a function.
                            </p>

                            <h4>Practice</h4>

                            <PracticeSection
                                id="parametric-inverses-practice"
                                problems={[
                                    {
                                        prompt: <>Given <ScrollMath math="x=t+2" /> and <ScrollMath math="y=3t" />, find the point when <InlineMath math="t=2" />.</>,
                                        solution: <InlineMath math="(4,6)" />,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="x=2t" /> and <ScrollMath math="y=t^2" />, eliminate the parameter to write <InlineMath math="y" /> in terms of <InlineMath math="x" />.</>,
                                        solution: <ScrollMath math="y=\frac{x^2}{4}" />,
                                    },
                                    {
                                        prompt: <>Given <ScrollMath math="x=3\cos(t)" /> and <ScrollMath math="y=3\sin(t)" />, identify the shape of the graph.</>,
                                        solution: <>A circle centered at the origin with radius <InlineMath math="3" />.</>,
                                    },
                                    {
                                        prompt: <>Find the inverse relation of <ScrollMath math="f(x)=x+7" />.</>,
                                        solution: <ScrollMath math="f^{-1}(x)=x-7" />,
                                    },
                                    {
                                        prompt: <>Find the inverse relation of <ScrollMath math="f(x)=4x-8" />.</>,
                                        solution: <ScrollMath math="f^{-1}(x)=\frac{x+8}{4}" />,
                                    },
                                    {
                                        prompt: <>Find the inverse relation of <ScrollMath math="f(x)=x^2+3" />.</>,
                                        solution: <ScrollMath math="y=\pm\sqrt{x-3} \text{(an inverse relation, not a function over the full original domain).}" />,
                                    },
                                    {
                                        prompt: <>Does <ScrollMath math="f(x)=x^3" /> have an inverse function? Explain using the Horizontal Line Test.</>,
                                        solution: <>Yes. It passes the Horizontal Line Test because it is strictly increasing.</>,
                                    },
                                    {
                                        prompt: <>Does <ScrollMath math="f(x)=x^2" /> have an inverse function over all real numbers?</>,
                                        solution: <>No. It fails the Horizontal Line Test. Its domain must be restricted, such as <InlineMath math="x\geq 0" />, for its inverse to be a function.</>,
                                    },
                                    {
                                        prompt: <>Find the inverse function of <ScrollMath math="f(x)=\sqrt{x}" />. State its domain.</>,
                                        solution: <> <ScrollMath math="f^{-1}(x)=x^2" />, with domain <InlineMath math="x\geq 0" />.</>,
                                    },
                                    {
                                        prompt: <>The point <InlineMath math="(3,8)" /> belongs to a relation. What point must belong to its inverse relation?</>,
                                        solution: <InlineMath math="(8,3)" />,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section5" className="mt-2">
                        <h2>Graphical Transformations</h2>

                        <p>
                            Graphical transformations allow us to modify an existing function
                            without having to graph an entirely new equation from scratch.
                            We can shift, stretch, compress, or reflect a graph by changing
                            parts of its equation.
                        </p>

                        <div className="mx-3">
                            <h4>Vertical and Horizontal Shifts</h4>

                            <p>
                                A <strong>vertical shift</strong> moves a graph up or down.
                                Adding a value outside the function moves it vertically:
                            </p>

                            <p className="text-center">
                                <InlineMath math="f(x)+k" />
                            </p>

                            <ul>
                                <li><InlineMath math="f(x)+k" /> moves the graph up by <InlineMath math="k" />.</li>
                                <li><InlineMath math="f(x)-k" /> moves the graph down by <InlineMath math="k" />.</li>
                            </ul>

                            <p>
                                A <strong>horizontal shift</strong> moves a graph left or right.
                                Changing the input of a function moves it horizontally:
                            </p>

                            <p className="text-center">
                                <InlineMath math="f(x-h)" />
                            </p>

                            <ul>
                                <li><InlineMath math="f(x-h)" /> moves the graph right by <InlineMath math="h" />.</li>
                                <li><InlineMath math="f(x+h)" /> moves the graph left by <InlineMath math="h" />.</li>
                            </ul>

                            <h5>Example: Shifting a Quadratic</h5>

                            <p>
                                Consider the original function <ScrollMath math="f(x)=x^2" />.
                                Changing it to <ScrollMath math="g(x)=(x-2)^2+3" /> moves the
                                graph 2 units right and 3 units up.
                            </p>

                            <Mafs height={240} viewBox={{ x: [-4, 5], y: [-2, 9] }} preserveAspectRatio={false} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.OfX color="#eb0b0b" y={(x) => x * x} />
                                <Point color="#940a0a" x={0} y={0} />

                                <Plot.OfX color="#0a9438" y={(x) => (x - 2) ** 2 + 3} />
                                <Point color="#0a600a" x={2} y={3} />
                            </Mafs>

                            <h4>Reflections</h4>

                            <p>
                                Reflections flip a graph across an axis.
                            </p>

                            <ul>
                                <li>
                                    <InlineMath math="-f(x)" /> reflects the graph across the
                                    <strong> x-axis</strong>.
                                </li>
                                <li>
                                    <InlineMath math="f(-x)" /> reflects the graph across the
                                    <strong> y-axis</strong>.
                                </li>
                            </ul>

                            <h5>Example: Reflection Across the X-Axis</h5>

                            <p>
                                The function <ScrollMath math="f(x)=x^2" /> opens upward, while <ScrollMath math="g(x)=-x^2" /> opens downward.
                            </p>

                            <Mafs height={220} viewBox={{ x: [-3, 3], y: [-4, 4] }} preserveAspectRatio={false} pan={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX color="#eb0b0b" y={(x) => x ** 2} />
                                <Plot.OfX color="#0a600a" y={(x) => -(x ** 2)} />
                            </Mafs>

                            <h4>Stretches and Compressions</h4>

                            <p>
                                Multiplying a function by a value changes how tall or short
                                its graph appears.
                            </p>

                            <ul>
                                <li>
                                    <InlineMath math="a \cdot f(x)" /> with <InlineMath math="|a|>1" />
                                    stretches the graph vertically.
                                </li>
                                <li>
                                    <InlineMath math="a \cdot f(x)" /> with <InlineMath math="0<|a|<1" />
                                    compresses the graph vertically.
                                </li>
                                <li>
                                    <InlineMath math="f(bx)" /> with <InlineMath math="|b|>1" />
                                    compresses the graph horizontally.
                                </li>
                                <li>
                                    <InlineMath math="f(bx)" /> with <InlineMath math="0<|b|<1" />
                                    stretches the graph horizontally.
                                </li>
                            </ul>

                            <h5>Example: Vertical Stretch</h5>

                            <p>
                                Compare <ScrollMath math="f(x)=x^2" /> with <ScrollMath math="g(x)=2x^2" />. Multiplying
                                the function by 2 makes the graph vertically stretched.
                            </p>

                            <Mafs height={220} viewBox={{ x: [-3, 3], y: [-1, 5] }} preserveAspectRatio={false} pan={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX color="#eb0b0b" y={(x) => x ** 2} />
                                <Plot.OfX color="#0a600a" y={(x) => 2 * x ** 2} />
                            </Mafs>

                            <h4>Combining Transformations</h4>

                            <p>
                                We can combine multiple transformations into one function.
                                A common form is:
                            </p>

                            <p className="text-center">
                                <ScrollMath math="g(x)=a \cdot f(b(x-h))+k" />
                            </p>

                            <ul>
                                <li><InlineMath math="a" /> controls vertical stretching and reflection.</li>
                                <li><InlineMath math="b" /> controls horizontal stretching and reflection.</li>
                                <li><InlineMath math="h" /> controls horizontal shifting.</li>
                                <li><InlineMath math="k" /> controls vertical shifting.</li>
                            </ul>

                            <p>
                                For example, <ScrollMath math="g(x)=-2(x-1)^2+4" /> is
                                shifted right 1, stretched vertically by 2, reflected across
                                the x-axis, and shifted up 4.
                            </p>

                            <PracticeSection
                                id="graphical-transformations-practice"
                                problems={[
                                    {
                                        prompt: <>Describe the transformation from <ScrollMath math="f(x)=x^2" /> to <ScrollMath math="g(x)=x^2+5" />.</>,
                                        solution: <>Shifted up 5 units.</>,
                                    },
                                    {
                                        prompt: <>Describe the transformation from <ScrollMath math="f(x)=x^2" /> to <ScrollMath math="g(x)=(x-3)^2" />.</>,
                                        solution: <>Shifted right 3 units.</>,
                                    },
                                    {
                                        prompt: <>Describe the transformation from <ScrollMath math="f(x)=x^2" /> to <ScrollMath math="g(x)=-x^2" />.</>,
                                        solution: <>Reflected across the x-axis.</>,
                                    },
                                    {
                                        prompt: <>Describe the transformation from <ScrollMath math="f(x)=x^2" /> to <ScrollMath math="g(x)=3x^2" />.</>,
                                        solution: <>Vertically stretched by a factor of 3.</>,
                                    },
                                    {
                                        prompt: <>Write a function that shifts <ScrollMath math="f(x)=|x|" /> left 4 units and down 2 units.</>,
                                        solution: <ScrollMath math="g(x)=|x+4|-2" />,
                                    },
                                    {
                                        prompt: <>Write a function that reflects <ScrollMath math="f(x)=x^2" /> across the x-axis and shifts it up 3 units.</>,
                                        solution: <ScrollMath math="g(x)=-x^2+3" />,
                                    },
                                    {
                                        prompt: <>Describe all transformations from <ScrollMath math="f(x)=x^2" /> to <ScrollMath math="g(x)=-2(x-1)^2+4" />.</>,
                                        solution: <>Shift right 1, vertically stretch by 2, reflect across the x-axis, and shift up 4.</>,
                                    },
                                ]}
                            />
                        </div>
                    </section>

                    <section id="section6" className="mt-2">
                        <h2>Modeling with Functions</h2>

                        <p>
                            Functions can be used to describe real-world situations. By
                            identifying relationships between quantities, we can create
                            equations that help us make predictions and solve problems.
                            This is called <strong>mathematical modeling</strong>.
                        </p>

                        <div className="mx-3">
                            <h4>Creating a Function Model</h4>

                            <p>
                                When creating a function to represent a real-world situation,
                                we generally:
                            </p>

                            <ol>
                                <li>Identify the quantities involved.</li>
                                <li>Decide which quantity is the input and which is the output.</li>
                                <li>Write an equation describing their relationship.</li>
                                <li>Use the function to answer questions about the situation.</li>
                            </ol>

                            <h4>Linear Models</h4>

                            <p>
                                Linear functions are useful when a quantity increases or
                                decreases by a constant amount.
                            </p>

                            <p className="text-center">
                                <InlineMath math="f(x)=mx+b" />
                            </p>

                            <ul>
                                <li><InlineMath math="m" /> represents the rate of change.</li>
                                <li><InlineMath math="b" /> represents the initial value.</li>
                            </ul>

                            <h5>Example: Renting a Bike</h5>

                            <p>
                                Suppose renting a bike costs $10 initially, plus $5 for every
                                hour rented. We can model the total cost using:
                            </p>

                            <p className="text-center">
                                <InlineMath math="C(h)=5h+10" />
                            </p>

                            <p>
                                If we rent the bike for 3 hours:
                            </p>

                            <p className="text-center">
                                <InlineMath math="C(3)=5(3)+10=25" />
                            </p>

                            <p>
                                The total cost would be $25.
                            </p>

                            <h4>Quadratic Models</h4>

                            <p>
                                Quadratic functions are commonly used to model situations
                                involving curved paths, maximums, and minimums.
                            </p>

                            <p className="text-center">
                                <InlineMath math="f(x)=ax^2+bx+c" />
                            </p>

                            <h5>Example: A Thrown Ball</h5>

                            <p>
                                Suppose the height of a ball after being thrown is modeled by:
                            </p>

                            <p className="text-center">
                                <InlineMath math="h(t)=-5t^2+20t+2" />
                            </p>

                            <p>
                                Here, <InlineMath math="t" /> represents time in seconds and <InlineMath math="h(t)" /> represents height.
                                Because the coefficient of <InlineMath math="t^2" /> is negative, the
                                parabola opens downward and has a maximum height.
                            </p>

                            <Mafs height={200} viewBox={{ x: [-2, 5], y: [-2, 30] }} preserveAspectRatio={false} pan={false} >
                                <Coordinates.Cartesian yAxis={{ lines: 5 }} />
                                <Plot.OfX y={(t) => -5 * t ** 2 + 20 * t + 2} />
                                <Point x={2} y={22} />
                            </Mafs>

                            <p>
                                The maximum occurs at <InlineMath math="t=2" /> seconds,
                                when the ball reaches a height of 22 units.
                            </p>

                            <h4>Exponential Models</h4>

                            <p>
                                Exponential functions are useful when a quantity increases
                                or decreases by a constant percentage over equal time intervals.
                            </p>

                            <p className="text-center">
                                <InlineMath math="f(x)=a(b)^x" />
                            </p>

                            <ul>
                                <li><InlineMath math="a" /> is the initial amount.</li>
                                <li><InlineMath math="b" /> is the growth or decay factor.</li>
                                <li>If <InlineMath math="b>1" />, the function represents growth.</li>
                                <li>If <InlineMath math="0<b<1" />, the function represents decay.</li>
                            </ul>

                            <h5>Example: Population Growth</h5>

                            <p>
                                Suppose a population starts at 100 and doubles every year.
                                We can model this using:
                            </p>

                            <p className="text-center">
                                <InlineMath math="P(t)=100(2)^t" />
                            </p>

                            <p>
                                After 3 years:
                            </p>

                            <p className="text-center">
                                <InlineMath math="P(3)=100(2)^3=800" />
                            </p>

                            <p>
                                The population would be 800.
                            </p>

                            <h4>Unit Conversion Using Conversion Factors</h4>

                            <div className="mb-2">
                                <h5>Example: Letting Units Work for You</h5>

                                <p>
                                    How many rotations per second does a 15-inch radius tire make
                                    on a vehicle traveling at 70 miles per hour?
                                </p>

                                <p>
                                    First, we calculate the circumference of the tire. One complete
                                    rotation travels a distance equal to the circumference:
                                </p>

                                <div className="text-center my-3">
                                    <InlineMath math="C = 2\pi r = 2\pi(15) = 30\pi \text{ inches}" />
                                </div>

                                <p>
                                    This means that one rotation covers 30π inches. We can now convert
                                    miles per hour into rotations per second using conversion factors:
                                </p>

                                <div className="table-responsive mb-3">
                                    <table className="table table-bordered text-center align-middle text-nowrap mb-0">
                                        <thead>
                                            <tr>
                                                <th>Starting Value</th>
                                                <th>Hours to Minutes</th>
                                                <th>Minutes to Seconds</th>
                                                <th>Miles to Feet</th>
                                                <th>Feet to Inches</th>
                                                <th>Inches to Rotations</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>70 miles</td>
                                                <td>1 hour</td>
                                                <td>1 minute</td>
                                                <td>5280 feet</td>
                                                <td>12 inches</td>
                                                <td>1 rotation</td>
                                            </tr>
                                            <tr>
                                                <td>1 hour</td>
                                                <td>60 minutes</td>
                                                <td>60 seconds</td>
                                                <td>1 mile</td>
                                                <td>1 foot</td>
                                                <td><InlineMath math="30\pi\text{ inches}" /></td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <p>
                                    Multiplying these conversion factors together gives:
                                </p>

                                <div className="text-center my-3">
                                    <InlineMath math="\displaystyle 70 \times \frac{1}{60} \times \frac{1}{60} \times \frac{5280}{1} \times \frac{12}{1} \times \frac{1}{30\pi}" />
                                </div>

                                <div className="text-center my-3">
                                    <InlineMath math="\displaystyle = \frac{70 \times 5280 \times 12}{60 \times 60 \times 30\pi}" />
                                </div>

                                <div className="text-center my-3">
                                    <BoxedMath math="\approx 13.07 \text{ rotations per second}" />
                                </div>

                                <p>
                                    Notice how the units cancel out, leaving only rotations per second.
                                    This technique is called <strong>dimensional analysis</strong>.
                                </p>

                                <PracticeSection
                                    id="conversion-factors-1"
                                    problems={[
                                        {
                                            prompt: <>Convert 45 miles per hour into feet per second. Use 5280 feet per mile and 60 seconds per minute.</>,
                                            solution: <>
                                                <ScrollMath math="45 \times \frac{5280}{60 \times 60}" />
                                                {" = "}
                                                <ScrollMath math="66 \text{ ft/s}" />
                                            </>,
                                        },
                                        {
                                            prompt: <>A vehicle travels at 60 MPH. Convert its speed into inches per second. Use 5280 feet per mile and 12 inches per foot.</>,
                                            solution: <>
                                                <ScrollMath math="60 \times \frac{5280 \times 12}{60 \times 60}" />
                                                {" = "}
                                                <ScrollMath math="1056 \text{ in/s}" />
                                            </>,
                                        },
                                        {
                                            prompt: <>A tire has a radius of 10 inches. Find its circumference in inches.</>,
                                            solution: <>
                                                <ScrollMath math="C=2\pi(10)=20\pi \text{ inches}" />
                                            </>,
                                        },
                                        {
                                            prompt: <>A vehicle travels at 60 MPH with tires that have a radius of 10 inches. How many rotations per minute (RPM) do the tires make?</>,
                                            solution: <>
                                                <ScrollMath math="\frac{60 \times 5280 \times 12}{60 \times 20\pi}" />
                                                {" = "}
                                                <ScrollMath math="\frac{6336}{\pi} \approx 2017.0 \text{ RPM}" />
                                            </>,
                                        },
                                        {
                                            prompt: <>A vehicle travels at 70 MPH with tires that have a radius of 15 inches. How many rotations per second do the tires make?</>,
                                            solution: <>
                                                <ScrollMath math="\frac{70 \times 5280 \times 12}{60 \times 60 \times 30\pi}" />
                                                {" = "}
                                                <ScrollMath math="\frac{154}{3\pi} \approx 16.34 \text{ rotations/sec}" />
                                            </>,
                                        },
                                        {
                                            prompt: <>A wheel has a circumference of 8 feet and rotates at 120 RPM. How many feet does it travel in one minute?</>,
                                            solution: <>
                                                <ScrollMath math="120 \times 8 = 960 \text{ feet/min}" />
                                            </>,
                                        },
                                        {
                                            prompt: <>A vehicle travels at 55 MPH. Its tires have a radius of 14 inches. Find the tire speed in RPM. Round your answer to the nearest whole number.</>,
                                            solution: <>
                                                <ScrollMath math="\frac{55 \times 5280 \times 12}{60 \times 28\pi}" />
                                                {" = "}
                                                <ScrollMath math="\frac{18480}{\pi} \approx 5882 \text{ RPM}" />
                                            </>,
                                        },
                                        {
                                            prompt: <>A vehicle's tire rotates at 800 RPM. The tire has a radius of 12 inches. Find the vehicle's speed in miles per hour. Use 5280 feet per mile and 12 inches per foot.</>,
                                            solution: <>
                                                <ScrollMath math="\frac{800 \times 24\pi \times 60}{12 \times 5280}" />
                                                {" = "}
                                                <ScrollMath math="\approx 17.14 \text{ MPH}" />
                                            </>,
                                        },
                                    ]}
                                />
                            </div>

                            <h4>Choosing a Model</h4>

                            <p>
                                Different situations are best represented by different types
                                of functions:
                            </p>

                            <div className="table-responsive mb-3">
                                <table className="table table-bordered text-center align-middle mb-0">
                                    <thead>
                                        <tr><th>Function</th><th>Common Application</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Linear</td><td>Constant rates of change</td></tr>
                                        <tr><td>Quadratic</td><td>Maximums, minimums, and projectile paths</td></tr>
                                        <tr><td>Exponential</td><td>Percentage growth and decay</td></tr>
                                    </tbody>
                                </table>
                            </div>

                            <PracticeSection
                                id="modeling-functions-practice"
                                problems={[
                                    {
                                        prompt: <>A taxi charges a $4 starting fee and $3 per mile. Write a function for the total cost <InlineMath math="C(x)" /> after traveling <InlineMath math="x" /> miles.</>,
                                        solution: <InlineMath math="C(x)=3x+4" />,
                                    },
                                    {
                                        prompt: <>Using <InlineMath math="C(x)=3x+4" />, find the cost of traveling 8 miles.</>,
                                        solution: <><InlineMath math="C(8)=28" /> The cost is $28. </>
                                    },
                                    {
                                        prompt: <>A gym charges a $25 membership fee and $15 per month. Write a function for the total cost after <InlineMath math="m" /> months.</>,
                                        solution: <InlineMath math="C(m)=15m+25" />,
                                    },
                                    {
                                        prompt: <>A ball's height is modeled by <ScrollMath math="h(t)=-5t^2+20t+2" />. Find its height after 1 second.</>,
                                        solution: <><InlineMath math="h(1)=17" /> The height is 17 units.</>
                                    },
                                    {
                                        prompt: <>For <ScrollMath math="h(t)=-5t^2+20t+2" />, at what time does the ball reach its maximum height?</>,
                                        solution: <>At <InlineMath math="t=2" /> seconds.</>,
                                    },
                                    {
                                        prompt: <>A population starts at 500 and doubles every year. Write an exponential model <InlineMath math="P(t)" />.</>,
                                        solution: <ScrollMath math="P(t)=500(2)^t" />,
                                    },
                                    {
                                        prompt: <>A car worth $20,000 loses 10% of its value each year. Write an exponential model <InlineMath math="V(t)" /> for its value after <InlineMath math="t" /> years.</>,
                                        solution: <ScrollMath math="V(t)=20000(0.9)^t" />,
                                    },
                                ]}
                            />
                        </div>
                    </section>
                    
                </section>

                {/*
                    <section id="section#">
                        <h2>Name</h2>

                        <section id="section#-#" className="mt-2">
                            <h3>Name</h3>

                            <div className="mx-5">
                            </div>
                        </section>

                    </section>
                 */}
            </div>
        </>
    );
}