import { Coordinates, Line, Mafs, Plot, Point } from "mafs";
import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";

const TOC: TocItem[] = [
    { id: "section1", title: "Linear & Quadratic Functions and Modeling", subsections: [
        { id: "section1-1", title: "Polynomials" },
        { id: "section1-2", title: "Linear Correlation" },
        { id: "section1-3", title: "Quadratics in Vertex-Form" },
        { id: "section1-3-1", title: "Finding Vertex from Standard Form" },
        { id: "section1-4", title: "Axis of Symmetry" },
        { id: "section1-5", title: "Vertical Free-Fall Motion" },
    ] },
    { id: "section2", title: "Power functions with Modeling", subsections: [
        { id: "section2-1", title: "Power & Monomial Functions" },
        { id: "section2-2", title: "Graphs of Power & Monomial Functions" },
        { id: "section2-3", title: "Regression with Power Functions" },
    ] },
    { id: "section3", title: "Polynomial Functions of Higher Degree with Modeling", subsections: [
        { id: "section3-1", title: "Polynomial Vocabulary" },
        { id: "section3-2", title: "Intermediate Value Theorem" },
        { id: "section3-3", title: "End Behavior of Polynomial Functions" },
        { id: "section3-4", title: "Shifts of Polynomial Functions" },
    ] },
    { id: "section4", title: "Real Zeros of Polynomial Functions", subsections: [
        { id: "section4-1", title: "Polynomial Division" },
        { id: "section4-2", title: "Remainder and Factor Theorems" },
        { id: "section4-3", title: "Rational Zeros Theorem" },
        { id: "section4-4", title: "Upper and Lower Bounds" },
    ] },
    { id: "section5", title: "Graphs of Rational Functions", subsections: [
        { id: "section5-1", title: "Rational Functions" },
        { id: "section5-2", title: "Intercepts and End Behavior" },
        { id: "section5-3", title: "Asymptotes" },
        { id: "section5-4", title: "Analyzing Rational Function Graphs" },
    ] },
    { id: "section6", title: "Solving Equations in One Variable", subsections: [
        { id: "section6-1", title: "Solving Rational Equations" },
        { id: "section6-2", title: "Extraneous Solutions" },
    ] },
    { id: "section7", title: "Solving Inequalities in One Variable", subsections: [
        { id: "section7-1", title: "Solving Inequalities" },
        { id: "section7-2", title: "Rational Inequalities" },
        { id: "section7-3", title: "Absolute Value Inequalities" },
    ] },
];

export default function PolyPowRatFuncs() {
    return (
        <>
            <h1>Polynomial, Power, and Rational Functions</h1>
            <p className="text-muted">
                This section will take a look into Polynomial, Power, and Rational Functions. These functions
                are widely used in various sciences. We will be covering the characteristics of these functions
                and how to find their roots.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">
                <section id="section1" className="mt-2">
                    <h2>Linear & Quadratic Functions and Modeling</h2>

                    {/* Polynomial Functions */}
                    <div id="section1-1" className="mx-5">
                        <h3>Polynomial Functions</h3>

                        <p>
                            A polynomial is an expression made up of constants and variables
                            raised to non-negative whole-number powers. These terms can be
                            combined using addition, subtraction, and multiplication.
                        </p>

                        <p>A polynomial function has the general form:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=a_nx^n+a_{n-1}x^{n-1}+\cdots+a_1x+a_0" />
                        </div>

                        <p>
                            The highest exponent with a nonzero coefficient is called the
                            <strong> degree</strong> of the polynomial.
                        </p>

                        <h4>Examples of Polynomials</h4>

                        <div className="table-responsive">
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Expression</th>
                                        <th>Degree</th>
                                        <th>Polynomial?</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><ScrollMath math="3x^2+5x-7" /></td>
                                        <td>2</td>
                                        <td>Yes</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="x^4-2x+1" /></td>
                                        <td>4</td>
                                        <td>Yes</td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="8" /></td>
                                        <td>0</td>
                                        <td>Yes</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\frac{1}{x}+2 = x^{-1}+2" /></td>
                                        <td>—</td>
                                        <td>No: negative exponent</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\sqrt{x}+3 = x^{1/2}+3" /></td>
                                        <td>—</td>
                                        <td>No: fractional exponent</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="2^x+1" /></td>
                                        <td>—</td>
                                        <td>No: variable in exponent</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Remember: polynomial exponents must be non-negative whole numbers
                            (0, 1, 2, 3, ...). The coefficients may be any real numbers.
                        </p>

                        <h4>Common Polynomial Types</h4>

                        <ul>
                            <li>
                                <strong>Constant:</strong> <ScrollMath math="f(x)=c" />
                            </li>
                            <li>
                                <strong>Linear:</strong> <ScrollMath math="f(x)=mx+b" />
                            </li>
                            <li>
                                <strong>Quadratic:</strong> <ScrollMath math="f(x)=ax^2+bx+c" />
                            </li>
                            <li>
                                <strong>Cubic:</strong> <ScrollMath math="f(x)=ax^3+bx^2+cx+d" />
                            </li>
                        </ul>

                        <p>
                            A linear function has degree 1, while a quadratic function has
                            degree 2. Their graphs have different shapes: lines and parabolas.
                        </p>
                    </div>

                    <hr />

                    {/* Linear Correlation */}
                    <div id="section1-2" className="mx-5">
                        <h3>Linear Correlation</h3>

                        <p>
                            Linear correlation describes how two variables are related.
                            When data points follow a pattern that is close to a straight
                            line, the variables have a linear correlation.
                        </p>

                        <p>There are three general types of linear correlation:</p>

                        <div className="row g-3 my-3">
                            <div className="col-md-4">
                                <h5>Positive Correlation</h5>
                                <Mafs viewBox={{ x: [-4, 4], y: [-4, 4] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => x} />
                                </Mafs>
                                <p>
                                    As one variable increases, the other tends to increase.
                                </p>
                            </div>

                            <div className="col-md-4">
                                <h5>Negative Correlation</h5>
                                <Mafs viewBox={{ x: [-4, 4], y: [-4, 4] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => -x} />
                                </Mafs>
                                <p>
                                    As one variable increases, the other tends to decrease.
                                </p>
                            </div>

                            <div className="col-md-4">
                                <h5>No Linear Correlation</h5>
                                <Mafs viewBox={{ x: [-4, 4], y: [-4, 4] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.Parametric xy={(t) => [t, Math.sin(t * 2)]} t={[-4, 4]} />
                                </Mafs>
                                <p>
                                    There is no clear straight-line pattern between the variables.
                                </p>
                            </div>
                        </div>

                        <p>
                            Correlation can also be described by its strength. Points that
                            stay close to a straight line have a strong linear correlation,
                            while points that are more spread out have a weaker correlation.
                        </p>

                        <p>
                            <strong>Important:</strong> Correlation does not necessarily mean
                            that one variable causes the other.
                        </p>

                        <h4>Example</h4>

                        <p>
                            Suppose a store tracks the number of items sold and its daily
                            revenue. If selling more items generally results in more revenue,
                            these variables have a positive correlation.
                        </p>
                    </div>

                    <hr />

                    {/* Quadratic Functions */}
                    <div id="section1-3" className="mx-5">
                        <h3>Quadratic Functions in Vertex Form</h3>

                        <p>
                            A quadratic function is a polynomial function of degree 2.
                            Its graph is called a <strong>parabola</strong>.
                        </p>

                        <p>Quadratic functions can be written in standard form:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=ax^2+bx+c" />
                        </div>

                        <p>
                            They can also be written in <strong>vertex form</strong>, which
                            makes it easier to identify the vertex of the parabola:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=a(x-h)^2+k" />
                        </div>

                        <p>In vertex form:</p>

                        <ul>
                            <li>
                                <InlineMath math="(h,k)" /> represents the vertex.
                            </li>
                            <li>
                                <InlineMath math="a" /> determines whether the parabola opens
                                upward or downward.
                            </li>
                            <li>
                                If <InlineMath math="a>0" />, the parabola opens upward and
                                has a minimum.
                            </li>
                            <li>
                                If <InlineMath math="a<0" />, the parabola opens downward and
                                has a maximum.
                            </li>
                        </ul>

                        <h4>Example 1: Identifying the Vertex</h4>

                        <p>Consider the function:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=2(x-3)^2+4" />
                        </div>

                        <p>
                            Comparing this to <InlineMath math="f(x)=a(x-h)^2+k" />, we get:
                        </p>

                        <ul>
                            <li><InlineMath math="a=2" /></li>
                            <li><InlineMath math="h=3" /></li>
                            <li><InlineMath math="k=4" /></li>
                        </ul>

                        <p>
                            Therefore, the vertex is <InlineMath math="(3,4)" />. Since <InlineMath math="a" /> is positive, the parabola opens upward.
                        </p>

                        <div className="text-center my-3">
                            <Mafs viewBox={{ x: [-1, 7], y: [0, 12] }} pan={false} preserveAspectRatio={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(x) => 2 * (x - 3) ** 2 + 4} />
                                <Point x={3} y={4} />
                            </Mafs>
                        </div>

                        <h4>Example 2: A Downward-Opening Parabola</h4>

                        <p>Consider another quadratic:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=-(x+2)^2+5" />
                        </div>

                        <p>
                            Its vertex is <InlineMath math="(-2,5)" />. Because <InlineMath math="a=-1" />, the parabola opens downward and
                            reaches a maximum value of 5.
                        </p>

                        <div className="text-center my-3">
                            <Mafs viewBox={{ x: [-6, 2], y: [-8, 7] }} pan={false} preserveAspectRatio={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(x) => -1 * ((x + 2) ** 2) + 5} />
                                <Point x={-2} y={5} />
                            </Mafs>
                        </div>
                    </div>

                    <hr />

                    {/* Axis of Symmetry */}
                    <div id="section1-4" className="mx-5">
                        <h3>Axis of Symmetry</h3>

                        <p>
                            The axis of symmetry is a vertical line that divides a parabola
                            into two matching halves. It always passes through the vertex.
                        </p>

                        <p>For a quadratic in vertex form:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=a(x-h)^2+k" />
                        </div>

                        <p>The axis of symmetry is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x=h" />
                        </div>

                        <h4>Example</h4>

                        <p>Given the function:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=2(x-3)^2+4" />
                        </div>

                        <p>
                            The vertex is <InlineMath math="(3,4)" />, so the axis of symmetry
                            is <InlineMath math="x=3" />.
                        </p>

                        <div className="text-center my-3">
                            <Mafs viewBox={{ x: [-1, 7], y: [0, 12] }} pan={false} preserveAspectRatio={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(x) => 2 * (x - 3) ** 2 + 4} />
                                <Line.Segment point1={[3, -10]} point2={[3, 30]} color="#eb4325" weight={2} />
                                <Point x={3} y={4} />
                            </Mafs>
                            <p className="text-muted">
                                The red line represents the axis of symmetry.
                            </p>
                        </div>

                        <p>
                            Points on opposite sides of the axis of symmetry have the same
                            height. For example, the points <InlineMath math="(2,6)" /> and <InlineMath math="(4,6)" /> are
                            equally distant from <InlineMath math="x=3" />.
                        </p>

                        <p>
                            You can also find the axis of symmetry from standard form using:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\displaystyle x=\frac{-b}{2a}" />
                        </div>
                    </div>

                    <h4 id="section1-3-1" >Finding the Vertex from Standard Form</h4>

                    <p>
                        A quadratic function in standard form is written as:
                    </p>

                    <div className="text-center my-3">
                        <InlineMath math="f(x)=ax^2+bx+c" />
                    </div>

                    <p>
                        To find the vertex, we first calculate its x-coordinate using:
                    </p>

                    <div className="text-center my-3">
                        <InlineMath math="\displaystyle x=\frac{-b}{2a}" />
                    </div>

                    <p>
                        Once we find the x-coordinate, substitute it back into the original
                        function to find the y-coordinate.
                    </p>

                    <h5>Example</h5>

                    <p>Find the vertex of the following quadratic:</p>

                    <div className="text-center my-3">
                        <InlineMath math="f(x)=2x^2-8x+3" />
                    </div>

                    <p>
                        <strong>Step 1:</strong> Identify the coefficients.
                    </p>

                    <div className="text-center my-3">
                        <InlineMath math="a=2,\quad b=-8,\quad c=3" />
                    </div>

                    <p>
                        <strong>Step 2:</strong> Find the x-coordinate of the vertex.
                    </p>

                    <div className="text-center my-3">
                        <InlineMath math="\displaystyle x=\frac{-b}{2a}" />
                        <br />
                        <br />
                        <InlineMath math="\displaystyle x=\frac{-(-8)}{2(2)}=2" />
                    </div>

                    <p>
                        <strong>Step 3:</strong> Substitute <InlineMath math="x=2" /> into
                        the original function.
                    </p>

                    <div className="text-center my-3">
                        <InlineMath math="f(2)=2(2)^2-8(2)+3" />
                        <br />
                        <InlineMath math="f(2)=8-16+3=-5" />
                    </div>

                    <p>
                        <strong>Final Answer:</strong> The vertex is:
                    </p>

                    <div className="text-center my-3">
                        <BoxedMath math="(2,-5)" />
                    </div>

                    <div className="text-center my-3">
                        <Mafs viewBox={{ x: [-1, 5], y: [-7, 5] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => 2 * x ** 2 - 8 * x + 3} />
                            <Point x={2} y={-5} />
                        </Mafs>
                    </div>

                    <p>
                        <strong>Remember:</strong> The vertex is the minimum point when
                        <InlineMath math="a>0" />, and the maximum point when <InlineMath math="a<0" />.
                    </p>

                    <hr />

                    {/* Free Fall */}
                    <div id="section1-5" className="mx-5">
                        <h3>Vertical Free-Fall Motion</h3>

                        <p>
                            When an object is thrown or dropped vertically, its height
                            changes over time due to gravity. Ignoring air resistance,
                            this motion can be modeled with a quadratic function.
                        </p>

                        <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                            <p>
                                The height <InlineMath math="s" /> and vertical velocity <InlineMath math="v" /> of an object in free-fall are given by
                            </p>
                            <div className="text-center my-3">
                                <ScrollMath math="s(t) = -\frac12gt^2+v_0t+s_0 \text{ and } v(t) = -gt + v_0" />
                            </div>
                            <p>
                                Where <InlineMath math="t" /> is time (in seconds), <ScrollMath math="g \approx 32\text{ft/sec}^2 \approx 9.8\text{m/sec}^2" /> is
                                the acceleration due to gravity, <ScrollMath math="v_0" /> is the
                                <i>initial vertical velocity</i> of the object, and <ScrollMath math="s_0" /> is the <i>initial height</i>.
                            </p>
                        </div>

                        <div className="text-center my-3">
                            <ScrollMath math="h(t)=-4.9t^2+v_0t+h_0" />
                        </div>

                        <ul>
                            <li>
                                <InlineMath math="h(t)" /> is the height at time <InlineMath math="t" />.
                            </li>
                            <li>
                                <ScrollMath math="v_0" /> is the initial vertical velocity.
                            </li>
                            <li>
                                <ScrollMath math="h_0" /> is the initial height.
                            </li>
                            <li>
                                <InlineMath math="-4.9" /> represents half the acceleration
                                due to gravity near Earth's surface.
                            </li>
                        </ul>

                        <p>
                            The negative coefficient means the parabola opens downward.
                            Its vertex represents the maximum height reached by the object
                            when it is thrown upward.
                        </p>

                        <h4>Example: Throwing a Ball</h4>

                        <p>
                            A ball is thrown upward from a height of 2 meters with an initial
                            velocity of 14 meters per second. Its height is modeled by:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="h(t)=-4.9t^2+14t+2" />
                        </div>

                        <p>
                            We can find the time when the ball reaches its maximum height
                            using the axis of symmetry formula:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\displaystyle t=\frac{-b}{2a}" />
                            <br /><br />
                            <InlineMath math="\displaystyle t=\frac{-14}{2(-4.9)}\approx1.43" />
                        </div>

                        <p>
                            Substitute this time into the height function:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="h(1.43)\approx12.00" />
                        </div>

                        <p>
                            The ball reaches a maximum height of approximately 12 meters
                            after 1.43 seconds.
                        </p>

                        <div className="text-center my-3">
                            <Mafs viewBox={{ x: [0, 3.5], y: [0, 13] }} pan={false} preserveAspectRatio={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(t) => -4.9 * t ** 2 + 14 * t + 2} />
                                <Point color="#dc3728" x={1.43} y={12} />
                            </Mafs>
                        </div>

                        <p>
                            To find when the ball hits the ground, set its height equal to
                            zero and solve:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="-4.9t^2+14t+2=0" />
                        </div>

                        <p>
                            The positive solution is approximately <InlineMath math="t=3.04" /> seconds.
                            The negative solution is not physically meaningful because it represents a time
                            before the ball was thrown.
                        </p>
                    </div>

                    <hr />

                    {/* Practice */}
                    <div className="mx-5">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="linear-quadratic-functions-practice"
                            problems={[
                                {
                                    prompt: <>
                                        Determine whether <ScrollMath math="f(x)=5x^3-2x+7" /> is a polynomial. If it is, state its degree.
                                    </>,
                                    solution: <>
                                        Yes. It is a polynomial of degree 3.
                                    </>
                                },
                                {
                                    prompt: <>
                                        Determine whether <ScrollMath math="f(x)=\frac{3}{x}+x^2" /> is a polynomial. Explain why or why not.
                                    </>,
                                    solution: <>
                                        No. The term <ScrollMath math="\frac{3}{x}=3x^{-1}" /> has a negative exponent.
                                    </>
                                },
                                {
                                    prompt: <>
                                        A dataset shows that as the number of hours worked
                                        increases, the amount of money earned also increases.
                                        What type of linear correlation would you expect?
                                    </>,
                                    solution: <>
                                        Positive correlation.
                                    </>
                                },
                                {
                                    prompt: <>
                                        Identify the vertex and direction of opening for <ScrollMath math="f(x)=3(x-2)^2-5" />.
                                    </>,
                                    solution: <>
                                        The vertex is <InlineMath math="(2,-5)" />. Since <InlineMath math="a=3" /> is positive, the parabola opens upward.
                                    </>
                                },
                                {
                                    prompt: <>
                                        Find the axis of symmetry for <ScrollMath math="f(x)=-(x+4)^2+7" />.
                                    </>,
                                    solution: <>
                                        The vertex is <InlineMath math="(-4,7)" />, so the axis of symmetry is <InlineMath math="x=-4" />.
                                    </>
                                },
                                {
                                    prompt: <>
                                        A ball is thrown upward from a height of 1 meter
                                        with an initial velocity of 10 meters per second.
                                        Its height is modeled by <ScrollMath math="h(t)=-4.9t^2+10t+1" />.
                                        Find the time when it reaches its maximum height.
                                    </>,
                                    solution: <>
                                        <ScrollMath math="t=\frac{-10}{2(-4.9)}\approx1.02" />.
                                        The ball reaches its maximum height after approximately
                                        1.02 seconds.
                                    </>
                                },
                                {
                                    prompt: <>
                                        A quadratic function has a vertex at <InlineMath math="(-3,6)" /> and opens downward.
                                        Write one possible equation in vertex form.
                                    </>,
                                    solution: <>
                                        One possible answer is <ScrollMath math="f(x)=-(x+3)^2+6" />.
                                    </>
                                }
                            ]}
                        />
                    </div>
                </section>


                <section id="section2">
                    <h2>Power Functions with Modeling</h2>

                    {/* Power Functions */}
                    <div id="section2-1" className="mx-5">
                        <h3>Power Functions</h3>

                        <p>
                            A power function is a function that can be written in the form:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=kx^p" />
                        </div>

                        <p>Where:</p>
                        <ul>
                            <li><InlineMath math="k" /> is a constant coefficient.</li>
                            <li><InlineMath math="p" /> is a constant exponent.</li>
                            <li><InlineMath math="x" /> is the input variable.</li>
                        </ul>

                        <p>
                            Power functions can have positive, negative, whole-number, or
                            fractional exponents. The exponent has a major effect on the
                            shape and behavior of the graph.
                        </p>

                        <h4>Examples of Power Functions</h4>

                        <ul>
                            <li><ScrollMath math="f(x)=3x^2" /></li>
                            <li><ScrollMath math="f(x)=5x^3" /></li>
                            <li><ScrollMath math="f(x)=\frac{4}{x^2}" display /></li>
                            <li><ScrollMath math="f(x)=\sqrt{x}" /></li>
                        </ul>
                    </div>

                    <hr />

                    {/* Monomial Functions */}
                    <div className="mx-5">
                        <h3>Monomial Functions</h3>

                        <p>
                            A monomial function is a power function whose exponent is a
                            non-negative whole number. Its general form is:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=ax^n" />
                        </div>

                        <p>
                            Where <InlineMath math="a" /> is a constant and <InlineMath math="n" /> is a non-negative integer.
                            Monomial functions are also polynomial functions.
                        </p>

                        <h4>Examples</h4>

                        <ul>
                            <li><ScrollMath math="f(x)=4x^2" /> is a monomial function.</li>
                            <li><ScrollMath math="f(x)=-2x^5" /> is a monomial function.</li>
                            <li><ScrollMath math="f(x)=7" /> is a constant monomial function.</li>
                            <li><ScrollMath math="f(x)=3x^2+2x" /> is not a monomial function because it has multiple terms.</li>
                            <li><ScrollMath math="f(x)=\frac{2}{x}" /> is not a monomial function because its exponent is negative.</li>
                        </ul>
                    </div>

                    <hr />

                    {/* Power and Monomial Graphs */}
                    <div id="section2-2" className="mx-5">
                        <h3>Graphs and Properties of Power Functions</h3>

                        <p>
                            The exponent determines many of the characteristics of a power
                            function. One useful way to study them is to compare even and
                            odd exponents.
                        </p>

                        <h4>Even Positive Exponents</h4>

                        <p>
                            Functions with positive even exponents, such as
                            <ScrollMath math="f(x)=x^2" /> and <ScrollMath math="f(x)=x^4" />, have graphs that are symmetric
                            about the y-axis.
                        </p>

                        <div className="row g-3 my-3">
                            <div className="col-md-6">
                                <h5>Quadratic</h5>
                                <Mafs viewBox={{ x: [-3, 3], y: [-1, 9] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => x ** 2} />
                                </Mafs>
                                <p className="mt-3"><InlineMath math="f(x)=x^2" /></p>
                            </div>
                            <div className="col-md-6">
                                <h5>Quartic</h5>
                                <Mafs viewBox={{ x: [-2, 2], y: [-1, 9] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => x ** 4} />
                                </Mafs>
                                <p className="mt-3"><InlineMath math="f(x)=x^4" /></p>
                            </div>
                        </div>

                        <p>Common properties:</p>
                        <ul>
                            <li>Domain: all real numbers.</li>
                            <li>Range: <InlineMath math="[0,\infty)" />.</li>
                            <li>Symmetric about the y-axis.</li>
                            <li>Decreasing to the left of the origin and increasing to the right.</li>
                            <li>Minimum value at <InlineMath math="(0,0)" />.</li>
                        </ul>

                        <h4>Odd Positive Exponents</h4>

                        <p>
                            Functions with positive odd exponents, such as
                            <InlineMath math="f(x)=x^3" /> and <InlineMath math="f(x)=x^5" />, have graphs that are symmetric
                            about the origin.
                        </p>

                        <div className="row g-3 my-3">
                            <div className="col-md-6">
                                <h5>Cubic</h5>
                                <Mafs viewBox={{ x: [-2, 2], y: [-8, 8] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => x ** 3} />
                                </Mafs>
                                <p className="mt-3"><InlineMath math="f(x)=x^3" /></p>
                            </div>
                            <div className="col-md-6">
                                <h5>Quintic</h5>
                                <Mafs viewBox={{ x: [-2, 2], y: [-8, 8] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => x ** 5} />
                                </Mafs>
                                <p className="mt-3"><InlineMath math="f(x)=x^5" /></p>
                            </div>
                        </div>

                        <p>Common properties:</p>
                        <ul>
                            <li>Domain: all real numbers.</li>
                            <li>Range: all real numbers.</li>
                            <li>Symmetric about the origin.</li>
                            <li>Increasing over the entire domain.</li>
                            <li>Passes through <InlineMath math="(0,0)" />.</li>
                        </ul>

                        <h4>Negative Exponents</h4>

                        <p>
                            A negative exponent creates a reciprocal power function.
                            For example:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=x^{-2}=\frac{1}{x^2}" display />
                        </div>

                        <div className="row g-3 my-3">
                            <div className="col-md-6">
                                <h5>Negative Even Exponent</h5>
                                <Mafs viewBox={{ x: [-4, 4], y: [-1, 5] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => 1 / (x ** 2)} />
                                </Mafs>
                                <p><ScrollMath math="f(x)=\frac{1}{x^2}" display /></p>
                            </div>
                            <div className="col-md-6">
                                <h5>Negative Odd Exponent</h5>
                                <Mafs viewBox={{ x: [-4, 4], y: [-5, 5] }} pan={false} preserveAspectRatio={false} >
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => 1 / x} />
                                </Mafs>
                                <p><ScrollMath math="f(x)=\frac{1}{x}" display /></p>
                            </div>
                        </div>

                        <p>Common properties:</p>
                        <ul>
                            <li>
                                Both functions are undefined at <InlineMath math="x=0" />.
                            </li>
                            <li>
                                Both have a vertical asymptote at <InlineMath math="x=0" />.
                            </li>
                            <li>
                                Both approach zero as <InlineMath math="|x|" /> becomes very large.
                            </li>
                            <li>
                                <ScrollMath math="\frac{1}{x^2}" display /> has range
                                <InlineMath math="(0,\infty)" /> and is symmetric about the y-axis.
                            </li>
                            <li>
                                <ScrollMath math="\frac{1}{x}" display /> has range
                                <InlineMath math="(-\infty,0)\cup(0,\infty)" /> and is symmetric about the origin.
                            </li>
                        </ul>

                        <h4>Fractional Exponents</h4>

                        <p>
                            Fractional exponents can represent roots. For example:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=x^{\displaystyle \frac12}=\sqrt{x}" display />
                        </div>

                        <div className="text-center my-3">
                            <Mafs viewBox={{ x: [-1, 9], y: [-1, 4] }} pan={false} preserveAspectRatio={false} >
                                <Coordinates.Cartesian />
                                <Plot.OfX y={(x) => Math.sqrt(x)} />
                            </Mafs>
                            <p className="mt-3"><InlineMath math="f(x)=\sqrt{x}" /></p>
                        </div>

                        <p>Common properties:</p>
                        <ul>
                            <li>Domain: <InlineMath math="[0,\infty)" />.</li>
                            <li>Range: <InlineMath math="[0,\infty)" />.</li>
                            <li>Increasing over its domain.</li>
                            <li>Passes through <InlineMath math="(0,0)" />.</li>
                        </ul>
                    </div>

                    <hr />

                    {/* Regression */}
                    <div id="section2-3" className="mx-5">
                        <h3>Regression with Power Functions</h3>

                        <p>
                            Regression is a method used to find a function that best
                            represents a set of data. A power regression models data using
                            a power function:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="y=ax^b" />
                        </div>

                        <p>
                            The values of <InlineMath math="a" /> and <InlineMath math="b" /> are
                            calculated from the data to create a curve that fits the points as closely as possible.
                        </p>

                        <h4>Example: Modeling Area</h4>

                        <p>
                            Suppose we measure the area of several squares with different
                            side lengths. Since the area of a square is the side length
                            squared, we expect a power relationship:
                        </p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center">
                                <thead>
                                    <tr>
                                        <th>Side Length (x)</th>
                                        <th>Area (y)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>1</td><td>1</td></tr>
                                    <tr><td>2</td><td>4</td></tr>
                                    <tr><td>3</td><td>9</td></tr>
                                    <tr><td>4</td><td>16</td></tr>
                                    <tr><td>5</td><td>25</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            A power regression would produce a model close to:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="y=x^2" />
                        </div>

                        <p>
                            This model can be used to estimate the area of a square for
                            side lengths that were not included in the original data.
                            For example, a square with a side length of 6 has an area of:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="y=6^2=36" />
                        </div>

                        <p>
                            When using regression with real-world data, the model may not
                            fit every point exactly. It finds the power function that
                            best describes the overall pattern.
                        </p>

                        <h4>Interpreting a Power Model</h4>

                        <p>Consider the model:</p>

                        <div className="text-center my-3">
                            <InlineMath math="y=3x^{1.5}" />
                        </div>

                        <ul>
                            <li>
                                <InlineMath math="3" /> is the coefficient that scales
                                the output.
                            </li>
                            <li>
                                <InlineMath math="1.5" /> is the exponent that controls
                                how the output changes as x increases.
                            </li>
                        </ul>

                        <p>
                            Power regression is useful for modeling relationships such as
                            area, volume, physical scaling, and other situations where
                            quantities change according to a power of another quantity.
                        </p>
                    </div>

                    <hr />

                    {/* Practice */}
                    <div className="mx-5">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="power-functions-practice"
                            problems={[
                                {
                                    prompt: <>
                                        Identify the coefficient and exponent in <ScrollMath math="f(x)=5x^4" />.
                                    </>,
                                    solution: <>
                                        The coefficient is <InlineMath math="5" /> and
                                        the exponent is <InlineMath math="4" />.
                                    </>
                                },
                                {
                                    prompt: <>
                                        Determine whether <ScrollMath math="f(x)=7x^3" /> is a monomial function.
                                    </>,
                                    solution: <>
                                        Yes. It has one term and a non-negative whole-number exponent.
                                    </>
                                },
                                {
                                    prompt: <>
                                        State the domain, range, and symmetry of <ScrollMath math="f(x)=x^4" />.
                                    </>,
                                    solution: <>
                                        Domain: all real numbers. Range: <InlineMath math="[0,\infty)" />. It is symmetric
                                        about the y-axis.
                                    </>
                                },
                                {
                                    prompt: <>
                                        State the domain, range, and symmetry of <ScrollMath math="f(x)=x^3" />.
                                    </>,
                                    solution: <>
                                        Domain and range: all real numbers. It is symmetric
                                        about the origin.
                                    </>
                                },
                                {
                                    prompt: <>
                                        What is the domain of <ScrollMath math="f(x)=\frac{1}{x^2}" display />?
                                    </>,
                                    solution: <>
                                        All real numbers except zero: <InlineMath math="(-\infty,0)\cup(0,\infty)" />.
                                    </>
                                },
                                {
                                    prompt: <>
                                        Evaluate <ScrollMath math="f(x)=\sqrt{x}" />
                                        when <InlineMath math="x=25" />.
                                    </>,
                                    solution: <>
                                        <ScrollMath math="f(25)=\sqrt{25}=5" />.
                                    </>
                                },
                                {
                                    prompt: <>
                                        A power regression produces the model <ScrollMath math="y=4x^2" />. Estimate y when <InlineMath math="x=3" />.
                                    </>,
                                    solution: <>
                                        <ScrollMath math="y=4(3)^2=36" />.
                                    </>
                                },
                                {
                                    prompt: <>
                                        A power regression produces the model <ScrollMath math="y=2x^{1.5}" />. Estimate y when <InlineMath math="x=4" />.
                                    </>,
                                    solution: <>
                                        <ScrollMath math="y=2(4)^{1.5}=16" />.
                                    </>
                                }
                            ]}
                        />
                    </div>
                </section>

                
                <section id="section3" className="mt-2">
                    <h2>Polynomial Functions of Higher Degree with Modeling</h2>

                    <div id="section3-1" className="mx-5">
                        <h3>Polynomial Vocabulary</h3>

                        <p>
                            A polynomial function is a function made up of terms containing
                            variables raised to non-negative whole-number powers. Polynomial
                            functions can have any degree, including degrees higher than two.
                        </p>

                        <p>Consider the polynomial:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=4x^4-3x^3+2x^2-7x+5" />
                        </div>

                        <p>There are several important terms used when describing polynomials:</p>

                        <ul>
                            <li>
                                <strong>Term:</strong> A part of a polynomial separated by addition or subtraction. For
                                example, <ScrollMath math="4x^4" />, <ScrollMath math="-3x^3" />, and <InlineMath math="5" /> are terms.
                            </li>
                            <li>
                                <strong>Coefficient:</strong> The number multiplying a variable.
                                In <ScrollMath math="4x^4" />, the coefficient is 4.
                            </li>
                            <li>
                                <strong>Constant:</strong> A term without a variable. In this
                                example, the constant is 5.
                            </li>
                            <li>
                                <strong>Degree:</strong> The largest exponent of the variable
                                with a nonzero coefficient. This polynomial has degree 4.
                            </li>
                            <li>
                                <strong>Leading coefficient:</strong> The coefficient of the
                                term with the highest degree. Here, it is 4.
                            </li>
                            <li>
                                <strong>Leading term:</strong> The term with the highest degree.
                                Here, it is <ScrollMath math="4x^4" />.
                            </li>
                            <li>
                                <strong>Zero:</strong> An input value that makes the polynomial
                                equal to zero. Zeros are also called roots or solutions.
                            </li>
                        </ul>

                        <h4>Common Polynomial Degrees</h4>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Degree</th>
                                        <th>Name</th>
                                        <th>Example</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>0</td>
                                        <td>Constant</td>
                                        <td><ScrollMath math="f(x)=5" /></td>
                                    </tr>
                                    <tr>
                                        <td>1</td>
                                        <td>Linear</td>
                                        <td><ScrollMath math="f(x)=2x+3" /></td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>Quadratic</td>
                                        <td><ScrollMath math="f(x)=x^2-4x+1" /></td>
                                    </tr>
                                    <tr>
                                        <td>3</td>
                                        <td>Cubic</td>
                                        <td><ScrollMath math="f(x)=x^3-2x+1" /></td>
                                    </tr>
                                    <tr>
                                        <td>4</td>
                                        <td>Quartic</td>
                                        <td><ScrollMath math="f(x)=x^4+3x^2-5" /></td>
                                    </tr>
                                    <tr>
                                        <td>5</td>
                                        <td>Quintic</td>
                                        <td><ScrollMath math="f(x)=x^5-x+2" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <hr />

                    <div id="section3-2" className="mx-5">
                        <h3>Intermediate Value Theorem</h3>

                        <p>
                            The <strong>Intermediate Value Theorem (IVT)</strong> tells us that
                            if a polynomial function is continuous on an interval, it must
                            pass through every y-value between its values at the endpoints.
                        </p>

                        <p>
                            In simpler terms, if a continuous polynomial starts below zero
                            and ends above zero, it must cross the x-axis somewhere in between.
                        </p>

                        <p>
                            For a function <InlineMath math="f(x)" /> that is continuous on <InlineMath math="[a,b]" />, if a value <InlineMath math="N" /> lies
                            between <InlineMath math="f(a)" /> and <InlineMath math="f(b)" />,
                            then there is at least one value <InlineMath math="c" /> between
                            a and b such that:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="f(c)=N" />
                        </div>

                        <h4>Example: Showing a Zero Exists</h4>

                        <p>Consider the polynomial:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=x^3-x-1" />
                        </div>

                        <p>Evaluate the function at two points:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(1)=-1" />
                            <br /><br />
                            <InlineMath math="f(2)=5" />
                        </div>

                        <p>
                            Since the function is continuous and changes from negative to
                            positive between <InlineMath math="x=1" /> and <InlineMath math="x=2" />,
                            it must cross the x-axis somewhere in that interval.
                        </p>

                        <Mafs height={260} viewBox={{ x: [-1, 3], y: [-4, 8] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x ** 3 - x - 1} color="#c025eb" />
                            <Point x={1} y={-1} color="#eb4325" />
                            <Point x={2} y={5} color="#eb4325" />
                        </Mafs>

                        <p>
                            Therefore, the Intermediate Value Theorem guarantees that at least
                            one real zero exists in the interval:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="(1,2)" />
                        </div>

                        <p>
                            The theorem tells us that a zero exists, but it does not tell us
                            its exact value.
                        </p>

                        <PracticeSection
                            id="intermediate-value-theorem-practice"
                            problems={[
                                {
                                    prompt: <>A continuous polynomial has <ScrollMath math="f(1)=-4" /> and <ScrollMath math="f(5)=6" />. Is there guaranteed to be a zero between 1 and 5?</>,
                                    solution: <>Yes. The function changes signs, so it must cross the x-axis somewhere in <InlineMath math="(1,5)" />.</>,
                                },
                                {
                                    prompt: <>A continuous polynomial has <ScrollMath math="f(2)=3" /> and <ScrollMath math="f(6)=8" />. Does the IVT guarantee a zero between 2 and 6?</>,
                                    solution: <>No. Both endpoint values are positive, so the IVT does not guarantee a zero in this interval.</>,
                                },
                                {
                                    prompt: <>If <ScrollMath math="f(0)=7" /> and <ScrollMath math="f(4)=-2" /> for a continuous polynomial, what can you conclude?</>,
                                    solution: <>At least one zero exists in <InlineMath math="(0,4)" />.</>,
                                },
                                {
                                    prompt: <>A continuous polynomial has <ScrollMath math="f(-3)=-5" /> and <ScrollMath math="f(-1)=2" />. What does the IVT guarantee?</>,
                                    solution: <>At least one zero exists in <InlineMath math="(-3,-1)" />.</>,
                                },
                                {
                                    prompt: <>Explain why the Intermediate Value Theorem can be used to guarantee a zero for a polynomial.</>,
                                    solution: <>Polynomial functions are continuous, so they must pass through every value between their endpoint outputs.</>,
                                },
                            ]}
                        />
                    </div>

                    <hr />

                    <div id="section3-3" className="mx-5">
                        <h3>End Behavior of Polynomial Graphs</h3>

                        <p>
                            The <strong>end behavior</strong> of a polynomial describes what
                            happens to the graph as <InlineMath math="x" /> moves toward
                            positive or negative infinity.
                        </p>

                        <p>
                            The degree and leading coefficient determine the end behavior.
                            There are four main possibilities:
                        </p>

                        <h4>Even Degree, Positive Leading Coefficient</h4>

                        <p>
                            Both ends of the graph point upward. For example:
                        </p>

                        <div className="text-center my-2">
                            <InlineMath math="f(x)=x^4" />
                        </div>

                        <Mafs height={220} viewBox={{ x: [-5, 5], y: [-1, 9] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x ** 4} />
                        </Mafs>

                        <h4>Even Degree, Negative Leading Coefficient</h4>

                        <p>
                            Both ends of the graph point downward. For example:
                        </p>

                        <div className="text-center my-2">
                            <InlineMath math="f(x)=-x^4" />
                        </div>

                        <Mafs height={220} viewBox={{ x: [-5, 5], y: [-9, 1] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => -(x ** 4)} />
                        </Mafs>

                        <h4>Odd Degree, Positive Leading Coefficient</h4>

                        <p>
                            The left end points downward and the right end points upward.
                            For example:
                        </p>

                        <div className="text-center my-2">
                            <InlineMath math="f(x)=x^3" />
                        </div>

                        <Mafs height={220} viewBox={{ x: [-5, 5], y: [-8, 8] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x ** 3} />
                        </Mafs>

                        <h4>Odd Degree, Negative Leading Coefficient</h4>

                        <p>
                            The left end points upward and the right end points downward.
                            For example:
                        </p>

                        <div className="text-center my-2">
                            <InlineMath math="f(x)=-x^3" />
                        </div>

                        <Mafs height={220} viewBox={{ x: [-5, 5], y: [-8, 8] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => -(x ** 3)} />
                        </Mafs>

                        <h4 className="mt-4">End Behavior Summary</h4>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Degree</th>
                                        <th>Leading Coefficient</th>
                                        <th>Left End</th>
                                        <th>Right End</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Even</td>
                                        <td>Positive</td>
                                        <td>Up</td>
                                        <td>Up</td>
                                    </tr>
                                    <tr>
                                        <td>Even</td>
                                        <td>Negative</td>
                                        <td>Down</td>
                                        <td>Down</td>
                                    </tr>
                                    <tr>
                                        <td>Odd</td>
                                        <td>Positive</td>
                                        <td>Down</td>
                                        <td>Up</td>
                                    </tr>
                                    <tr>
                                        <td>Odd</td>
                                        <td>Negative</td>
                                        <td>Up</td>
                                        <td>Down</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Remember that the degree determines whether the ends point in the
                            same or opposite directions, while the leading coefficient
                            determines whether the right end points up or down.
                        </p>
                    </div>

                    <hr />

                    <div id="section3-4" className="mx-5">
                        <h3>Shifts of Polynomial Graphs</h3>

                        <p>
                            Polynomial graphs can be moved around the coordinate plane by
                            changing their equations. These changes are called
                            <strong> transformations</strong>.
                        </p>

                        <p>Consider the parent function:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=x^3" />
                        </div>

                        <p>We can transform this graph in several ways:</p>

                        <ul>
                            <li>
                                <strong>Vertical shift:</strong> Adding a value outside the
                                function moves the graph up or down.
                            </li>
                            <li>
                                <strong>Horizontal shift:</strong> Adding or subtracting a
                                value inside the function moves the graph left or right.
                            </li>
                            <li>
                                <strong>Reflection:</strong> Multiplying the function by
                                negative one reflects the graph across the x-axis.
                            </li>
                            <li>
                                <strong>Vertical stretch or compression:</strong> Multiplying
                                the function by a value changes how steep or flat the graph is.
                            </li>
                        </ul>

                        <h4>Example: Vertical and Horizontal Shifts</h4>

                        <p>Compare these functions:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=x^3" />
                            <br /><br />
                            <InlineMath math="g(x)=(x-2)^3+3" />
                        </div>

                        <p>
                            The graph of <InlineMath math="g(x)" /> is shifted 2 units right
                            and 3 units up compared to <InlineMath math="f(x)" />.
                        </p>

                        <Mafs height={260} viewBox={{ x: [-4, 6], y: [-8, 8] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x ** 3} color="#c025eb" />
                            <Plot.OfX y={(x) => (x - 2) ** 3 + 3} color="#eb4325" />
                            <Point x={0} y={0} color="#c025eb" />
                            <Point x={2} y={3} color="#eb4325" />
                        </Mafs>

                        <p className="text-muted">
                            Purple: original function. Red: shifted function.
                        </p>

                        <h4>General Transformation Form</h4>

                        <div className="text-center my-3">
                            <InlineMath math="g(x)=a(x-h)+k" />
                        </div>

                        <ul>
                            <li><InlineMath math="h" /> shifts the graph horizontally.</li>
                            <li><InlineMath math="k" /> shifts the graph vertically.</li>
                            <li><InlineMath math="a" /> controls vertical stretching and reflection.</li>
                        </ul>

                        <PracticeSection
                            id="polynomial-functions-practice"
                            problems={[
                                {
                                    prompt: <>Identify the degree and leading coefficient of <ScrollMath math="f(x)=-5x^6+2x^3-7" />.</>,
                                    solution: <>Degree: 6. Leading coefficient: -5.</>,
                                },
                                {
                                    prompt: <>Describe the end behavior of <ScrollMath math="f(x)=3x^5-2x+1" />.</>,
                                    solution: <>Odd degree with a positive leading coefficient: left end down, right end up.</>,
                                },
                                {
                                    prompt: <>Describe the end behavior of <ScrollMath math="f(x)=-2x^4+3x^2" />.</>,
                                    solution: <>Even degree with a negative leading coefficient: both ends point down.</>,
                                },
                                {
                                    prompt: <>How is <ScrollMath math="g(x)=(x+4)^3-2" /> shifted from <ScrollMath math="f(x)=x^3" />?</>,
                                    solution: <>4 units left and 2 units down.</>,
                                },
                                {
                                    prompt: <>How is <ScrollMath math="g(x)=-2x^4+5" /> transformed from <ScrollMath math="f(x)=x^4" />?</>,
                                    solution: <>Reflected across the x-axis, vertically stretched by a factor of 2, and shifted 5 units up.</>,
                                },
                                {
                                    prompt: <>A continuous polynomial has <ScrollMath math="f(-2)=-3" /> and <ScrollMath math="f(4)=7" />. What does the IVT guarantee?</>,
                                    solution: <>At least one zero exists in <InlineMath math="(-2,4)" />.</>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section4" className="mt-2">
                    <h2>Real Zeros of Polynomial Functions</h2>

                    <div id="section4-1" className="mx-5">
                        <h3>Polynomial Division</h3>

                        <p>
                            Polynomial division is used to divide one polynomial by another.
                            There are two common methods: long division and synthetic division.
                        </p>

                        <h4>Polynomial Long Division</h4>

                        <p>
                            Long division works similarly to regular numerical long division.
                            We divide the leading terms, multiply, subtract, and repeat until
                            the remainder has a lower degree than the divisor.
                        </p>

                        <h5>Example</h5>

                        <p>Divide the following polynomials:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{x^2+5x+6}{x+2}" display />
                        </div>

                        <p><strong>Step 1:</strong> Divide the leading terms.</p>

                        <div className="text-center my-2">
                            <ScrollMath math="\frac{x^2}{x}=x" display />
                        </div>

                        <p><strong>Step 2:</strong> Multiply the divisor by x and subtract.</p>

                        <div className="text-center my-2">
                            <ScrollMath math="(x^2+5x+6)-(x^2+2x)=3x+6" />
                        </div>

                        <p><strong>Step 3:</strong> Divide the new leading terms.</p>

                        <div className="text-center my-2">
                            <ScrollMath math="\frac{3x}{x}=3" display />
                        </div>

                        <p><strong>Step 4:</strong> Multiply and subtract again.</p>

                        <div className="text-center my-2">
                            <ScrollMath math="(3x+6)-(3x+6)=0" />
                        </div>

                        <p>
                            The remainder is zero, so the final quotient is:
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="x+3" />
                        </div>

                        <p className="mt-3">
                            The same division can be written using the traditional long division format:
                        </p>

                        <div className="d-flex justify-content-center my-4">
                            <table className="text-center" style={{ borderCollapse: "collapse", width: "auto" }}>
                                <tbody>
                                    <tr>
                                        <td className="px-3"></td>
                                        <td className="px-3" style={{ borderBottom: "1px solid var(--bs-body-color)" }}>
                                            <InlineMath math="x+3" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-3" style={{ borderRight: "1px solid var(--bs-body-color)" }}>
                                            <InlineMath math="x+2" />
                                        </td>
                                        <td className="px-3">
                                            <ScrollMath math="x^2+5x+6" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-3"></td>
                                        <td className="px-3">
                                            <ScrollMath math="-(x^2+2x)" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-3"></td>
                                        <td className="px-3" style={{ borderTop: "1px solid var(--bs-body-color)" }}>
                                            <InlineMath math="3x+6" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-3"></td>
                                        <td className="px-3">
                                            <InlineMath math="-(3x+6)" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className="px-3"></td>
                                        <td className="px-3" style={{ borderTop: "1px solid var(--bs-body-color)" }}>
                                            <InlineMath math="0" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h4>Synthetic Division</h4>

                        <p>
                            Synthetic division is a shorter method that can be used when
                            dividing a polynomial by a linear factor in the form <InlineMath math="x-c" />.
                        </p>

                        <p>
                            Consider dividing <ScrollMath math="x^3-4x^2+x+6" /> by <InlineMath math="x-2" />.
                        </p>

                        <p>The number on the left is -2. Write the coefficients of the polynomial:</p>

                        <div className="text-center my-3">
                            <InlineMath math="1,\ -4,\ 1,\ 6" />
                        </div>

                        <p>Follow these steps:</p>

                        <ol>
                            <li>Bring down the first coefficient.</li>
                            <li>Multiply it by 2 and place the result under the next coefficient.</li>
                            <li>Add the column.</li>
                            <li>Repeat until the last column is reached.</li>
                        </ol>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <tbody>
                                    <tr>
                                        <th style={{ "borderBottom": "3px solid var(--bs-body-color)", "borderRight": "3px solid var(--bs-body-color)" }}>2</th>
                                        <td>1</td><td>-4</td><td>1</td><td>6</td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td><td>2</td><td>-4</td><td>-6</td>
                                    </tr>
                                    <tr style={{ "borderTop": "3px solid var(--bs-body-color)" }}>
                                        <th></th>
                                        <td>1</td><td>-2</td><td>-3</td><td>0</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            The bottom row contains the coefficients of the quotient and
                            the remainder. The final zero means there is no remainder.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="x^2-2x-3" />
                        </div>

                        <p>
                            Therefore:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{x^3-4x^2+x+6}{x-2}=x^2-2x-3" display />
                        </div>
                    </div>

                    <hr />

                    <div id="section4-2" className="mx-5">
                        <h3>Remainder and Factor Theorems</h3>

                        <h4>Remainder Theorem</h4>

                        <p>
                            The Remainder Theorem states that when a polynomial
                            <InlineMath math="f(x)" /> is divided by <InlineMath math="x-c" />,
                            the remainder is equal to <InlineMath math="f(c)" />.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\text{Remainder}=f(c)" />
                        </div>

                        <h5>Example</h5>

                        <p>Find the remainder when:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=x^3-2x+4" />
                        </div>

                        <p>is divided by <InlineMath math="x-2" />.</p>

                        <p>Using the Remainder Theorem, substitute 2:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(2)=2^3-2(2)+4=8" />
                        </div>

                        <p>The remainder is 8.</p>

                        <h4>Factor Theorem</h4>

                        <p>
                            The Factor Theorem is a special case of the Remainder Theorem.
                            It states that <InlineMath math="x-c" /> is a factor of
                            <InlineMath math="f(x)" /> if and only if:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="f(c)=0" />
                        </div>

                        <h5>Example</h5>

                        <p>Determine whether <InlineMath math="x-2" /> is a factor of:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=x^3-4x^2+x+6" />
                        </div>

                        <p>Substitute 2 into the polynomial:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(2)=8-16+2+6=0" />
                        </div>

                        <p>
                            Since the result is zero, <InlineMath math="x-2" /> is a factor.
                        </p>

                        <PracticeSection
                            id="remainder-factor-theorem-practice"
                            problems={[
                                {
                                    prompt: <>Find the remainder when <ScrollMath math="f(x)=x^2+3x+5" /> is divided by <InlineMath math="x-2" />.</>,
                                    solution: <InlineMath math="f(2)=4+6+5=15" />,
                                },
                                {
                                    prompt: <>Find the remainder when <ScrollMath math="f(x)=2x^3-x+4" /> is divided by <InlineMath math="x+1" />.</>,
                                    solution: <InlineMath math="f(-1)=-2+1+4=3" />,
                                },
                                {
                                    prompt: <>Determine whether <InlineMath math="x-3" /> is a factor of <ScrollMath math="f(x)=x^2-5x+6" />.</>,
                                    solution: <>Yes. <ScrollMath math="f(3)=9-15+6=0" />.</>,
                                },
                                {
                                    prompt: <>Determine whether <InlineMath math="x+2" /> is a factor of <ScrollMath math="f(x)=x^3+4x^2+x-6" />.</>,
                                    solution: <>Yes. <ScrollMath math="f(-2)=-8+16-2-6=0" />.</>,
                                },
                                {
                                    prompt: <>If the remainder when <InlineMath math="f(x)" /> is divided by <InlineMath math="x-4" /> is zero, what can you conclude?</>,
                                    solution: <><InlineMath math="x-4" /> is a factor of the polynomial, and <InlineMath math="4" /> is a zero.</>,
                                },
                            ]}
                        />
                    </div>

                    <hr />

                    <div id="section4-3" className="mx-5">
                        <h3>Rational Zeros Theorem</h3>

                        <p>
                            The Rational Zeros Theorem helps us find possible rational zeros
                            of a polynomial. It gives us a list of candidates to test rather
                            than requiring us to guess every possible value.
                        </p>

                        <p>
                            For a polynomial with integer coefficients, any rational zero
                            can be written in the form:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\displaystyle \frac{p}{q}" />
                        </div>

                        <ul>
                            <li><InlineMath math="p" /> is a factor of the constant term.</li>
                            <li><InlineMath math="q" /> is a factor of the leading coefficient.</li>
                        </ul>

                        <p>
                            Remember to include both positive and negative possibilities.
                        </p>

                        <h4>Example</h4>

                        <p>Find the possible rational zeros of:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=2x^3-3x^2-8x+12" />
                        </div>

                        <p><strong>Step 1:</strong> Identify the constant term and leading coefficient.</p>

                        <ul>
                            <li>Constant term: 12</li>
                            <li>Leading coefficient: 2</li>
                        </ul>

                        <p><strong>Step 2:</strong> Find their factors.</p>

                        <ul>
                            <li>Factors of 12: 1, 2, 3, 4, 6, 12</li>
                            <li>Factors of 2: 1, 2</li>
                        </ul>

                        <p><strong>Step 3:</strong> Create the possible rational zeros.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\pm1,\ \pm2,\ \pm3,\ \pm4,\ \pm6,\ \pm12,\ \pm\frac12,\ \pm\frac32"/>
                        </div>

                        <p>
                            These are only candidates. We still need to test them using
                            substitution or synthetic division.
                        </p>

                        <h4>Finding the Actual Zeros</h4>

                        <p>
                            For this example, testing <InlineMath math="x=2" /> gives:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="f(2)=16-12-16+12=0" />
                        </div>

                        <p>
                            Therefore, <InlineMath math="x-2" /> is a factor. Dividing gives:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="2x^2+x-6" />
                        </div>

                        <p>Factor the remaining quadratic:</p>

                        <div className="text-center my-3">
                            <InlineMath math="(2x-3)(x+2)" />
                        </div>

                        <p>The complete factorization is:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=(x-2)(2x-3)(x+2)" />
                        </div>

                        <p>The zeros are:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x=2,\quad x=\frac32,\quad x=-2" />
                        </div>

                        <PracticeSection
                            id="rational-zeros-practice"
                            problems={[
                                {
                                    prompt: <>List the possible rational zeros of <ScrollMath math="f(x)=x^3-5x+6" />.</>,
                                    solution: <ScrollMath math="\pm1,\ \pm2,\ \pm3,\ \pm6" />,
                                },
                                {
                                    prompt: <>List the possible rational zeros of <ScrollMath math="f(x)=2x^2+5x+3" />.</>,
                                    solution: <ScrollMath math="\pm1,\ \pm3,\ \pm\frac12,\ \pm\frac32" />,
                                },
                                {
                                    prompt: <>List the possible rational zeros of <ScrollMath math="f(x)=3x^3-4x+2" />.</>,
                                    solution: <ScrollMath math="\pm1,\ \pm2,\ \pm\frac13,\ \pm\frac23" />,
                                },
                                {
                                    prompt: <>Test whether <InlineMath math="x=2" /> is a zero of <ScrollMath math="f(x)=x^3-3x^2-4x+12" />.</>,
                                    solution: <>Yes. <ScrollMath math="f(2)=8-12-8+12=0" />.</>,
                                },
                                {
                                    prompt: <>A polynomial has a constant term of 10 and a leading coefficient of 4. What form can its rational zeros take?</>,
                                    solution: <>They must be of the form <ScrollMath math="\pm\frac{p}{q}" />, where p divides 10 and q divides 4.</>,
                                },
                            ]}
                        />
                    </div>

                    <hr />

                    <div id="section4-4" className="mx-5">
                        <h3>Upper and Lower Bounds</h3>

                        <p>
                            The Upper and Lower Bounds Theorem helps us identify values that
                            are guaranteed to be greater than or less than every real zero
                            of a polynomial.
                        </p>

                        <p>
                            We use synthetic division to test a possible upper or lower bound.
                        </p>

                        <h4>Upper Bound</h4>

                        <p>
                            If synthetic division by a positive number produces a bottom row
                            containing only non-negative numbers, that number is an
                            <strong> upper bound</strong> for the real zeros.
                        </p>

                        <h4>Lower Bound</h4>

                        <p>
                            If synthetic division by a negative number produces a bottom row
                            with alternating signs, that number is a
                            <strong> lower bound</strong> for the real zeros.
                        </p>

                        <h4>Example</h4>

                        <p>Consider the polynomial:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=x^3-2x^2-5x+6" />
                        </div>

                        <h5>Testing an Upper Bound</h5>

                        <p>Use synthetic division with 4:</p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <tbody>
                                    <tr>
                                        <th style={{ "borderBottom": "3px solid var(--bs-body-color)", "borderRight": "3px solid var(--bs-body-color)" }} >4</th>
                                        <td>1</td>
                                        <td>-2</td>
                                        <td>-5</td>
                                        <td>6</td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                        <td>4</td>
                                        <td>8</td>
                                        <td>12</td>
                                    </tr>
                                    <tr style={{ "borderTop": "3px solid var(--bs-body-color)", }}>
                                        <th></th>
                                        <td>1</td>
                                        <td>2</td>
                                        <td>3</td>
                                        <td>18</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Every number in the bottom row is non-negative. Therefore, <InlineMath math="4" /> is an upper bound.
                        </p>

                        <h5>Testing a Lower Bound</h5>

                        <p>Now use synthetic division with -3:</p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <tbody>
                                    <tr>
                                        <th style={{ "borderBottom": "3px solid var(--bs-body-color)", "borderRight": "3px solid var(--bs-body-color)" }} >-3</th>
                                        <td>1</td>
                                        <td>-2</td>
                                        <td>-5</td>
                                        <td>6</td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                        <td>-3</td>
                                        <td>15</td>
                                        <td>-30</td>
                                    </tr>
                                    <tr style={{ "borderTop": "3px solid var(--bs-body-color)", }}>
                                        <th></th>
                                        <td>1</td>
                                        <td>-5</td>
                                        <td>10</td>
                                        <td>-24</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            The signs alternate: positive, negative, positive, negative.
                            Therefore, <InlineMath math="-3" /> is a lower bound.
                        </p>

                        <p>
                            This tells us that every real zero of the polynomial must lie
                            between -3 and 4.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="-3\leq x\leq4" />
                        </div>

                        <PracticeSection
                            id="polynomial-bounds-practice"
                            problems={[
                                {
                                    prompt: <>Use synthetic division to determine whether 3 is an upper bound for <ScrollMath math="f(x)=x^2-2x-3" />.</>,
                                    solution: <>Yes. Synthetic division by 3 gives the bottom row <InlineMath math="1,1,0" />, which contains only non-negative values.</>,
                                },
                                {
                                    prompt: <>Use synthetic division to determine whether -2 is a lower bound for <ScrollMath math="f(x)=x^2+x-2" />.</>,
                                    solution: <>Yes. The bottom row is <InlineMath math="1,-1,0" />, which alternates signs when zero is included as the final entry.</>,
                                },
                                {
                                    prompt: <>If 5 is an upper bound and -4 is a lower bound, what interval contains all real zeros?</>,
                                    solution: <InlineMath math="[-4,5]" />,
                                },
                                {
                                    prompt: <>If synthetic division by a positive number produces a bottom row with all non-negative entries, what does that tell you?</>,
                                    solution: <>The number is an upper bound for the real zeros.</>,
                                },
                                {
                                    prompt: <>If synthetic division by a negative number produces alternating signs in the bottom row, what does that tell you?</>,
                                    solution: <>The number is a lower bound for the real zeros.</>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section5" className="mt-2">
                    <h2>Graphs of Rational Functions</h2>

                    <div id="section5-1" className="mx-5">
                        <h3>Rational Functions</h3>

                        <p>
                            A <strong>rational function</strong> is a function that can be
                            written as the ratio of two polynomial functions.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{P(x)}{Q(x)}" display />
                        </div>

                        <p>
                            Here, <InlineMath math="P(x)" /> is the numerator and <InlineMath math="Q(x)" /> is the denominator. The denominator
                            cannot equal zero.
                        </p>

                        <h4>Examples</h4>

                        <ul>
                            <li><ScrollMath math="f(x)=\frac{1}{x}" display /> is a rational function.</li>
                            <li><ScrollMath math="f(x)=\frac{x+2}{x^2-4}" display /> is a rational function.</li>
                            <li><ScrollMath math="f(x)=\frac{x^2+3x}{2x-1}" display /> is a rational function.</li>
                        </ul>

                        <p>
                            The domain of a rational function includes all real numbers
                            except values that make the original denominator zero.
                        </p>

                        <h4>Example: Finding the Domain</h4>

                        <p>Consider:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{x+1}{x-3}" display />
                        </div>

                        <p>The denominator cannot equal zero:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x-3\neq0" />
                        </div>

                        <p>
                            Therefore, <InlineMath math="x\neq3" />. The domain is:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="(-\infty,3)\cup(3,\infty)" />
                        </div>
                    </div>

                    <hr />

                    <div id="section5-2" className="mx-5">
                        <h3>Intercepts and Asymptotes</h3>

                        <h4>x-Intercepts</h4>

                        <p>
                            The x-intercepts are the points where the graph crosses or touches
                            the x-axis. To find them, set the numerator equal to zero and
                            solve, making sure the denominator is not also zero.
                        </p>

                        <h5>Example</h5>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{x-2}{x+1}" display />
                        </div>

                        <p>Set the numerator equal to zero:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x-2=0\rightarrow x=2" />
                        </div>

                        <p>The x-intercept is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="(2,0)" />
                        </div>

                        <h4>y-Intercept</h4>

                        <p>
                            The y-intercept is found by substituting <InlineMath math="x=0" />,
                            provided the function is defined there.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(0)=\frac{0-2}{0+1}=-2" display />
                        </div>

                        <p>The y-intercept is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="(0,-2)" />
                        </div>

                        <h4>Vertical Asymptotes</h4>

                        <p>
                            A vertical asymptote occurs at an x-value where the denominator
                            is zero after common factors have been canceled.
                        </p>

                        <p>
                            For <ScrollMath math="f(x)=\frac{x-2}{x+1}" display />, the denominator
                            is zero when:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="x+1=0\rightarrow x=-1" />
                        </div>

                        <p>Therefore, the vertical asymptote is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x=-1" />
                        </div>

                        <h4>Horizontal Asymptotes</h4>

                        <p>
                            Horizontal asymptotes describe the value that a rational function
                            approaches as <InlineMath math="x" /> moves toward positive or
                            negative infinity.
                        </p>

                        <p>Compare the degrees of the numerator and denominator:</p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Degree Comparison</th>
                                        <th>Horizontal Asymptote</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Numerator degree is smaller</td>
                                        <td><InlineMath math="y=0" /></td>
                                    </tr>
                                    <tr>
                                        <td>Degrees are equal</td>
                                        <td>
                                            <ScrollMath math="y=\frac{\text{leading coefficient of numerator}}{\text{leading coefficient of denominator}}" display />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Numerator degree is larger</td>
                                        <td>No horizontal asymptote</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h5>Example 1: Smaller Numerator Degree</h5>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{2x+1}{x^2+3}" display />
                        </div>

                        <p>
                            The numerator has degree 1 and the denominator has degree 2.
                            Therefore, the horizontal asymptote is <InlineMath math="y=0" />.
                        </p>

                        <h5>Example 2: Equal Degrees</h5>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{3x^2+1}{2x^2-4}" display />
                        </div>

                        <p>
                            Both degrees are 2. Divide the leading coefficients:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\displaystyle y=\frac32" />
                        </div>

                        <h4>Slant Asymptotes</h4>

                        <p>
                            A slant asymptote is a diagonal line that a rational function
                            approaches as <InlineMath math="x" /> moves toward infinity.
                            It can occur when the numerator's degree is exactly one greater
                            than the denominator's degree.
                        </p>

                        <p>For example:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{x^2+1}{x}" display />
                        </div>

                        <p>Divide the numerator by the denominator:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=x+\frac1x" display />
                        </div>

                        <p>As x moves toward infinity, the fraction approaches zero.</p>

                        <div className="text-center my-3">
                            <InlineMath math="y=x" />
                        </div>

                        <p>
                            Therefore, the slant asymptote is <InlineMath math="y=x" />.
                        </p>
                    </div>

                    <hr />

                    <div id="section5-3" className="mx-5">
                        <h3>Analyzing Rational Function Graphs</h3>

                        <p>
                            When analyzing a rational function, it is useful to identify
                            several important features before sketching its graph.
                        </p>

                        <ol>
                            <li>Find the domain by determining where the denominator is zero.</li>
                            <li>Find the x-intercepts by setting the numerator equal to zero.</li>
                            <li>Find the y-intercept by evaluating the function at zero.</li>
                            <li>Find vertical asymptotes and any holes.</li>
                            <li>Determine horizontal or slant asymptotes.</li>
                            <li>Use these features to sketch the graph.</li>
                        </ol>

                        <h4>Example: Analyzing a Rational Function</h4>

                        <p>Consider:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{x^2-1}{x^2-x-2}" display />
                        </div>

                        <p><strong>Step 1: Factor the numerator and denominator.</strong></p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{(x-1)(x+1)}{(x-2)(x+1)}" display />
                        </div>

                        <p><strong>Step 2: Simplify the function.</strong></p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\frac{x-1}{x-2}" display />
                        </div>

                        <p>
                            The original function is still undefined at <InlineMath math="x=-1" /> and <InlineMath math="x=2" />.
                            Canceling a factor does not remove the original domain restriction.
                        </p>

                        <p><strong>Step 3: Identify the hole.</strong></p>

                        <p>
                            Since the factor <InlineMath math="x+1" /> canceled, there is a
                            hole at <InlineMath math="x=-1" />. Substitute this value into
                            the simplified function:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(-1)=\frac{-1-1}{-1-2}=\frac23" />
                        </div>

                        <p>The hole is at:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\left(-1,\frac23\right)" />
                        </div>

                        <p><strong>Step 4: Identify the vertical asymptote.</strong></p>

                        <p>
                            The remaining denominator equals zero at <InlineMath math="x=2" />,
                            so the vertical asymptote is <InlineMath math="x=2" />.
                        </p>

                        <p><strong>Step 5: Find the intercepts.</strong></p>

                        <ul>
                            <li>
                                x-intercept: <InlineMath math="x-1=0" />, giving <InlineMath math="(1,0)" />.
                            </li>
                            <li>
                                y-intercept: <ScrollMath math="f(0)=\frac12" />, giving <ScrollMath math="\left(0,\frac12\right)" />.
                            </li>
                        </ul>

                        <p><strong>Step 6: Find the horizontal asymptote.</strong></p>

                        <p>
                            The numerator and denominator have equal degrees. Their leading
                            coefficients are both 1, so the horizontal asymptote is <InlineMath math="y=1" />.
                        </p>

                        <h4>Graph</h4>

                        <Mafs height={300} viewBox={{ x: [-5, 6], y: [-5, 5] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => (x - 1) / (x - 2)}
                                domain={[-5, 1.98]}
                                color="#c025eb"
                            />
                            <Plot.OfX
                                y={(x) => (x - 1) / (x - 2)}
                                domain={[2.02, 6]}
                                color="#c025eb"
                            />
                            <Line.ThroughPoints
                                point1={[2, -5]}
                                point2={[2, 5]}
                                color="#eb4325"
                                style="dashed"
                            />
                            <Line.ThroughPoints
                                point1={[-5, 1]}
                                point2={[6, 1]}
                                color="#eb4325"
                                style="dashed"
                            />
                            <Point x={1} y={0} />
                            <Point x={0} y={0.5} />
                            <Point
                                x={-1}
                                y={2 / 3}
                                color=""
                                svgCircleProps={{
                                    fill: "var(--mafs-bg)",
                                    stroke: "#c025eb",
                                    strokeWidth: 2,
                                    r: 5,
                                }}
                            />
                        </Mafs>

                        <p className="text-muted">
                            The dashed lines represent the asymptotes. The hollow point
                            represents the hole.
                        </p>

                        <PracticeSection
                            id="rational-functions-practice"
                            problems={[
                                {
                                    prompt: <>Find the domain of <ScrollMath math="f(x)=\frac{2}{x-5}" display />.</>,
                                    solution: <InlineMath math="(-\infty,5)\cup(5,\infty)" />,
                                },
                                {
                                    prompt: <>Find the x-intercept of <ScrollMath math="f(x)=\frac{x+3}{x-2}" display />.</>,
                                    solution: <InlineMath math="(-3,0)" />,
                                },
                                {
                                    prompt: <>Find the y-intercept of <ScrollMath math="f(x)=\frac{2x+4}{x+1}" display />.</>,
                                    solution: <InlineMath math="(0,4)" />,
                                },
                                {
                                    prompt: <>Find the horizontal asymptote of <ScrollMath math="f(x)=\frac{4x+1}{2x-3}" display />.</>,
                                    solution: <InlineMath math="y=2" />,
                                },
                                {
                                    prompt: <>Find the horizontal asymptote of <ScrollMath math="f(x)=\frac{3x+1}{x^2+4}" display />.</>,
                                    solution: <InlineMath math="y=0" />,
                                },
                                {
                                    prompt: <>Find the slant asymptote of <ScrollMath math="f(x)=\frac{x^2+4}{x}" display />.</>,
                                    solution: <InlineMath math="y=x" />,
                                },
                                {
                                    prompt: <>Identify the hole in <ScrollMath math="f(x)=\frac{x^2-4}{x^2-x-2}" display />.</>,
                                    solution: <>The hole is at <InlineMath math="x=-2" />. Its y-coordinate is <ScrollMath math="\frac43" />, so the hole is <ScrollMath math="\left(-2,\frac43\right)" />.</>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section6" className="mt-2">
                    <h2>Solving Equations in One Variable</h2>

                    <div id="section6-1" className="mx-5">
                        <h3>Solving Rational Equations</h3>

                        <p>
                            A <strong>rational equation</strong> is an equation that contains
                            one or more rational expressions. These equations can be solved
                            by clearing the denominators using the least common denominator
                            (LCD).
                        </p>

                        <h4>Finding the Least Common Denominator (LCD)</h4>

                        <p>
                            The <strong>least common denominator (LCD)</strong> is the smallest
                            expression that every denominator divides into evenly. It allows
                            us to combine fractions or eliminate fractions from an equation.
                        </p>

                        <h5>Example 1: Numerical Denominators</h5>

                        <p>Find the LCD of the following fractions:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{4}+\frac{1}{6}" display />
                        </div>

                        <p>
                            <strong>Step 1:</strong> List multiples of each denominator.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="4: 4,\ 8,\ 12,\ 16,\ldots" />
                            <br /><br />
                            <InlineMath math="6: 6,\ 12,\ 18,\ 24,\ldots" />
                        </div>

                        <p>
                            <strong>Step 2:</strong> Find the smallest multiple they have in common.
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="\text{LCD}=12" />
                        </div>

                        <p>
                            Both fractions can now be rewritten with a denominator of 12:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{4}+\frac{1}{6}=\frac{3}{12}+\frac{2}{12}" display />
                        </div>

                        <h5>Example 2: Algebraic Denominators</h5>

                        <p>Find the LCD of:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{x}+\frac{1}{x+3}" display />
                        </div>

                        <p>
                            <strong>Step 1:</strong> Identify the denominators.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="x \text{ and } x+3" />
                        </div>

                        <p>
                            <strong>Step 2:</strong> Include each distinct factor in the LCD.
                            Since neither denominator contains the other, multiply them together.
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="\text{LCD}=x(x+3)" />
                        </div>

                        <p>
                            <strong>Step 3:</strong> Rewrite each fraction using the LCD.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{x}=\frac{x+3}{x(x+3)}" display />
                            <br /><br />
                            <ScrollMath math="\frac{1}{x+3}=\frac{x}{x(x+3)}" display />
                        </div>

                        <h5>Example 3: Denominators with a Common Factor</h5>

                        <p>Find the LCD of:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{x^2}+\frac{1}{2x}" display />
                        </div>

                        <p>
                            <strong>Step 1:</strong> Factor the denominators.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="x^2=x\cdot x" />
                            <br /><br />
                            <InlineMath math="2x=2\cdot x" />
                        </div>

                        <p>
                            <strong>Step 2:</strong> Include every factor, using the greatest
                            number of times it appears in either denominator.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\text{LCD}=2\cdot x\cdot x" />
                            <br /><br />
                            <BoxedMath math="{\text{LCD}=2x^2}" />
                        </div>

                        <p>
                            <strong>Step 3:</strong> Rewrite both fractions using the LCD.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{x^2}=\frac{2}{2x^2}" display />
                            <br /><br />
                            <ScrollMath math="\frac{1}{2x}=\frac{x}{2x^2}" display />
                        </div>

                        <p>
                            Notice that we only need one factor of 2 and two factors of x.
                            We do not need to multiply the original denominators together
                            when they already share factors.
                        </p>

                        <h4>General Steps</h4>

                        <ol>
                            <li>Identify values that make any denominator equal to zero.</li>
                            <li>Factor the denominators when possible.</li>
                            <li>Find the least common denominator.</li>
                            <li>Multiply every term by the LCD.</li>
                            <li>Simplify and solve the resulting equation.</li>
                            <li>Check the solutions in the original equation.</li>
                        </ol>

                        <h4>Example</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{x}+\frac{1}{x+2}=1" display />
                        </div>

                        <p><strong>Step 1:</strong> Identify restrictions.</p>

                        <p>
                            The denominators cannot equal zero, so <InlineMath math="x\neq0" /> and{" "}
                            <InlineMath math="x\neq-2" />.
                        </p>

                        <p><strong>Step 2:</strong> Find the LCD.</p>

                        <div className="text-center my-3">
                            <InlineMath math="\text{LCD}=x(x+2)" />
                        </div>

                        <p><strong>Step 3:</strong> Multiply every term by the LCD.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x(x+2)\left(\frac{1}{x}\right)+x(x+2)\left(\frac{1}{x+2}\right)=x(x+2)(1)" display />
                            <br /><br />
                            <ScrollMath math="(x+2)+x=x(x+2)" />
                        </div>

                        <p><strong>Step 4:</strong> Simplify and solve.</p>

                        <div className="text-center my-3">
                            <InlineMath math="2x+2=x^2+2x" />
                            <br /><br />
                            <InlineMath math="x^2-2=0" />
                            <br /><br />
                            <InlineMath math="x=\pm\sqrt{2}" />
                        </div>

                        <p>
                            <strong>Step 5:</strong> Check the restrictions.
                        </p>

                        <p>
                            Neither solution is 0 or -2, so both are valid solutions.
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="{x=-\sqrt{2},\quad x=\sqrt{2}}" />
                        </div>
                    </div>

                    <hr />

                    <div id="section6-2" className="mx-5">
                        <h3>Eliminating Extraneous Solutions</h3>

                        <p>
                            An <strong>extraneous solution</strong> is a value that appears
                            while solving an equation but does not satisfy the original
                            equation.
                        </p>

                        <p>
                            Extraneous solutions can occur when solving rational equations
                            because multiplying by an expression containing a variable may
                            produce a candidate that makes an original denominator zero.
                        </p>

                        <h4>Example</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{1}{x-1}=\frac{2}{x^2-1}" display />
                        </div>

                        <p><strong>Step 1:</strong> Factor the denominator.</p>

                        <div className="text-center my-3">
                            <InlineMath math="x^2-1=(x-1)(x+1)" />
                        </div>

                        <p>
                            The original equation is undefined at <InlineMath math="x=1" /> and <InlineMath math="x=-1" />.
                        </p>

                        <p><strong>Step 2:</strong> Multiply both sides by the LCD.</p>

                        <div className="text-center my-3">
                            <InlineMath math="(x-1)(x+1)" />
                        </div>

                        <p>This gives:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x+1=2" />
                        </div>

                        <p><strong>Step 3:</strong> Solve.</p>

                        <div className="text-center my-3">
                            <InlineMath math="x=1" />
                        </div>

                        <p>
                            <strong>Step 4:</strong> Check the result in the original equation.
                        </p>

                        <p>
                            The value <InlineMath math="x=1" /> makes the original denominators
                            equal to zero. Therefore, it is not allowed.
                        </p>

                        <p>
                            This means the equation has <strong>no solution</strong>.
                            The value <InlineMath math="x=1" /> is an extraneous solution.
                        </p>

                        <h4>Important Reminder</h4>

                        <p>
                            Always check candidate solutions in the original equation.
                            A solution must satisfy the original equation and all of its
                            domain restrictions.
                        </p>

                        <PracticeSection
                            id="rational-equations-practice"
                            problems={[
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{2}{x}=4" display />.</>,
                                    solution: <ScrollMath math="x=\frac12" display />,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{1}{x+2}=3" display />.</>,
                                    solution: <ScrollMath math="x=-\frac53" display />,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{1}{x}+\frac{1}{x+1}=1" display />.</>,
                                    solution: <>The solutions are <ScrollMath math="x=\frac{-1+\sqrt5}{2}" display /> and <ScrollMath math="x=\frac{-1-\sqrt5}{2}" display />.</>,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{x}{x-2}=\frac{2}{x-2}" display /> and check for extraneous solutions.</>,
                                    solution: <>The candidate is <InlineMath math="x=2" />, but this makes the original denominator zero. There is no solution.</>,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{3}{x-1}=\frac{6}{x^2-1}" display /> and check for extraneous solutions.</>,
                                    solution: <>The candidate is <InlineMath math="x=1" />, but it is excluded by the original denominator. There is no solution.</>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section7" className="mt-2">
                    <h2>Solving Inequalities in One Variable</h2>

                    <div id="section7-1" className="mx-5">
                        <h3>Solving Inequalities</h3>

                        <p>
                            An inequality compares two expressions using symbols instead
                            of an equals sign.
                        </p>

                        <ul>
                            <li><InlineMath math="&lt;" /> means less than.</li>
                            <li><InlineMath math="&gt;" /> means greater than.</li>
                            <li><InlineMath math="\leq" /> means less than or equal to.</li>
                            <li><InlineMath math="\geq" /> means greater than or equal to.</li>
                        </ul>

                        <p>
                            Solving an inequality is similar to solving an equation.
                            We isolate the variable, but instead of finding one value,
                            we usually find a range of possible values.
                        </p>

                        <h4>Important Rule</h4>

                        <p>
                            When multiplying or dividing both sides of an inequality by
                            a negative number, reverse the inequality symbol.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="-2x&lt;6" />
                            <br /><br />
                            <InlineMath math="x&gt;-3" />
                        </div>

                        <h4>Example 1: Linear Inequality</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <InlineMath math="3x+4\leq13" />
                        </div>

                        <p>Subtract 4 from both sides:</p>

                        <div className="text-center my-3">
                            <InlineMath math="3x\leq9" />
                        </div>

                        <p>Divide by 3:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x\leq3" />
                        </div>

                        <p>The solution in interval notation is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="(-\infty,3]" />
                        </div>

                        <h4>Example 2: Quadratic Inequality</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x^2-5x+6&gt;0" />
                        </div>

                        <p>Factor the expression:</p>

                        <div className="text-center my-3">
                            <InlineMath math="(x-2)(x-3)&gt;0" />
                        </div>

                        <p>
                            The critical values, referred to as roots, are 2 and 3. They divide the number line
                            into three intervals:
                        </p>

                        <ul>
                            <li><InlineMath math="(-\infty,2)" /></li>
                            <li><InlineMath math="(2,3)" /></li>
                            <li><InlineMath math="(3,\infty)" /></li>
                        </ul>

                        <p>
                            Test one value from each interval. The product is positive
                            outside the two roots and negative between them.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="(-\infty,2)\cup(3,\infty)" />
                        </div>

                        <p>
                            The endpoints are not included because the inequality is
                            strictly greater than zero.
                        </p>
                    </div>

                    <hr />

                    <div id="section7-2" className="mx-5">
                        <h3>Solving Rational Inequalities</h3>

                        <p>
                            A rational inequality contains a rational expression and an
                            inequality symbol. To solve one, we find the critical values
                            and determine where the expression is positive or negative.
                        </p>

                        <h4>General Steps</h4>

                        <ol>
                            <li>Move all terms to one side so the other side is zero.</li>
                            <li>Combine the expressions into one fraction.</li>
                            <li>Find the zeros of the numerator.</li>
                            <li>Find the values that make the denominator zero.</li>
                            <li>Use these values to divide the number line into intervals.</li>
                            <li>Test each interval and select the intervals that satisfy the inequality.</li>
                        </ol>

                        <p>
                            Remember: numerator zeros may be included when the inequality
                            allows equality, but denominator zeros are never included.
                        </p>

                        <h4>Example</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\frac{x-2}{x+1}\geq0" display />
                        </div>

                        <p><strong>Step 1:</strong> Find the critical values.</p>

                        <ul>
                            <li>Numerator zero: <InlineMath math="x=2" /></li>
                            <li>Denominator zero: <InlineMath math="x=-1" /></li>
                        </ul>

                        <p>
                            These values divide the number line into three intervals:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="(-\infty,-1),\quad(-1,2),\quad(2,\infty)" />
                        </div>

                        <p><strong>Step 2:</strong> Test each interval.</p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Interval</th>
                                        <th>Test Value</th>
                                        <th>Sign</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><InlineMath math="(-\infty,-1)" /></td>
                                        <td><InlineMath math="-2" /></td>
                                        <td>Positive</td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="(-1,2)" /></td>
                                        <td><InlineMath math="0" /></td>
                                        <td>Negative</td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="(2,\infty)" /></td>
                                        <td><InlineMath math="3" /></td>
                                        <td>Positive</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p><strong>Step 3:</strong> Select the positive intervals.</p>

                        <p>
                            Since the inequality includes equality, we include <InlineMath math="x=2" />.
                            However, <InlineMath math="x=-1" /> must remain excluded because it makes the denominator zero.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="(-\infty,-1)\cup[2,\infty)" />
                        </div>

                        <PracticeSection
                            id="rational-inequalities-practice"
                            problems={[
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{x-3}{x+2}&gt;0" />.</>,
                                    solution: <InlineMath math="(-\infty,-2)\cup(3,\infty)" />,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{x+1}{x-4}\leq0" />.</>,
                                    solution: <InlineMath math="[-1,4)" />,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{x-2}{x+5}\geq0" />.</>,
                                    solution: <InlineMath math="(-\infty,-5)\cup[2,\infty)" />,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{x+3}{x-1}&lt;0" />.</>,
                                    solution: <InlineMath math="(-3,1)" />,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\frac{x-1}{x+2}\geq0" />.</>,
                                    solution: <InlineMath math="(-\infty,-2)\cup[1,\infty)" />,
                                },
                            ]}
                        />
                    </div>

                    <hr />

                    <div id="section7-3" className="mx-5">
                        <h3>Solving Absolute Value Inequalities</h3>

                        <p>
                            Absolute value represents the distance of a number from zero.
                            Because distance cannot be negative, absolute value is always
                            greater than or equal to zero.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="|x|=\begin{cases}x &\text{ if } x\geq 0\\-x &\text{ if } x<0\end{cases}" />
                        </div>

                        <p>
                            Absolute value inequalities can be solved by considering
                            the distance between a value and zero.
                        </p>

                        <h4>Less Than Inequalities</h4>

                        <p>
                            An absolute value less than a positive number means the value
                            is within that distance from zero.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="|x|&lt;a\rightarrow -a&lt;x&lt;a" />
                        </div>

                        <p>For example:</p>

                        <div className="text-center my-3">
                            <InlineMath math="|x|&lt;4" />
                            <br /><br />
                            <InlineMath math="-4&lt;x&lt;4" />
                        </div>

                        <h4>Greater Than Inequalities</h4>

                        <p>
                            An absolute value greater than a positive number means the
                            value is farther away from zero than that distance.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="|x|&gt;a\rightarrow x&lt;-a\text{ or }x&gt;a" />
                        </div>

                        <p>For example:</p>

                        <div className="text-center my-3">
                            <InlineMath math="|x|&gt;3" />
                            <br /><br />
                            <InlineMath math="x&lt;-3\text{ or }x&gt;3" />
                        </div>

                        <h4>Summary of Absolute Value Inequalities</h4>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Original Inequality</th>
                                        <th>Equivalent Inequality</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><ScrollMath math="|x|&lt;a" /></td>
                                        <td><ScrollMath math="-a&lt;x&lt;a" /></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="|x|\leq a" /></td>
                                        <td><ScrollMath math="-a\leq x\leq a" /></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="|x|&gt;a" /></td>
                                        <td><ScrollMath math="x&lt;-a\text{ or }x&gt;a" /></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="|x|\geq a" /></td>
                                        <td><ScrollMath math="x\leq-a\text{ or }x\geq a" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h4>Example 1: Less Than</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <InlineMath math="|2x-4|\leq6" />
                        </div>

                        <p>Rewrite as a compound inequality:</p>

                        <div className="text-center my-3">
                            <InlineMath math="-6\leq2x-4\leq6" />
                        </div>

                        <p>Add 4 to all three parts:</p>

                        <div className="text-center my-3">
                            <InlineMath math="-2\leq2x\leq10" />
                        </div>

                        <p>Divide everything by 2:</p>

                        <div className="text-center my-3">
                            <InlineMath math="-1\leq x\leq5" />
                        </div>

                        <p>The solution is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="[-1,5]" />
                        </div>

                        <h4>Example 2: Greater Than</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <InlineMath math="|x+2|&gt;5" />
                        </div>

                        <p>Split the inequality into two possibilities:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x+2&lt;-5\quad\text{or}\quad x+2&gt;5" />
                        </div>

                        <p>Solve both inequalities:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x&lt;-7\quad\text{or}\quad x&gt;3" />
                        </div>

                        <p>The solution is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="(-\infty,-7)\cup(3,\infty)" />
                        </div>

                        <PracticeSection
                            id="absolute-value-inequalities-practice"
                            problems={[
                                {
                                    prompt: <>Solve <InlineMath math="|x|&lt;5" />.</>,
                                    solution: <InlineMath math="(-5,5)" />,
                                },
                                {
                                    prompt: <>Solve <InlineMath math="|x|\geq3" />.</>,
                                    solution: <InlineMath math="(-\infty,-3]\cup[3,\infty)" />,
                                },
                                {
                                    prompt: <>Solve <InlineMath math="|x-2|\leq4" />.</>,
                                    solution: <InlineMath math="[-2,6]" />,
                                },
                                {
                                    prompt: <>Solve <InlineMath math="|2x+1|&lt;7" />.</>,
                                    solution: <InlineMath math="(-4,3)" />,
                                },
                                {
                                    prompt: <>Solve <InlineMath math="|3x-6|&gt;9" />.</>,
                                    solution: <InlineMath math="(-\infty,-1)\cup(5,\infty)" />,
                                },
                            ]}
                        />
                    </div>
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