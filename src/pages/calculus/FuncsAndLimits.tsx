import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";
import { Coordinates, Mafs, Plot, Point, Line } from "mafs";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Limits of Functions",
        subsections: [
            { id: "section1-1", title: "Introduction to Limits" },
            { id: "section1-2", title: "One-Sided Limits" },
            { id: "section1-3", title: "Estimating Limits" },
            { id: "section1-4", title: "Limit Laws and Direct Substitution" },
            { id: "section1-5", title: "Factoring and Rationalization" },
            { id: "section1-6", title: "Infinite Limits" },
            { id: "section1-7", title: "Limits at Infinity" },
            { id: "section1-8", title: "Important Trigonometric Limits" },
        ],
    },
    {
        id: "section2",
        title: "Squeeze/Sandwich Theorem",
        subsections: [
            { id: "section2-1", title: "Definition and Conditions" },
            { id: "section2-2", title: "Applying the Theorem" },
            { id: "section2-3", title: "Oscillating Functions" },
        ],
    },
    {
        id: "section3",
        title: "Continuity & the Intermediate Value Theorem",
        subsections: [
            { id: "section3-1", title: "Continuity at a Point" },
            { id: "section3-2", title: "Types of Discontinuities" },
            { id: "section3-3", title: "Continuity on an Interval" },
            { id: "section3-4", title: "Intermediate Value Theorem" },
            { id: "section3-5", title: "Finding and Verifying Zeros" },
        ],
    },
];

export default function FuncsAndLimits() {
    return (
        <>
            <h1>Functions & Limits</h1>

            <p className="text-muted">
                Limits describe how functions behave as their inputs approach
                a particular value. They form the foundation of differential
                and integral calculus.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* SECTION 1 */}
                <section id="section1" className="mt-2">
                    <h2>Limits of Functions</h2>

                    {/* INTRODUCTION */}
                    <div id="section1-1" className="mx-5 mt-4">
                        <h3>Introduction to Limits</h3>

                        <p>
                            A limit describes the value that a function approaches
                            as its input approaches a particular number.
                        </p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to a}f(x)=L" />

                        <ul>
                            <li><InlineMath math="a" />: The input being approached.</li>
                            <li><InlineMath math="L" />: The output being approached.</li>
                            <li><InlineMath math="f(x)" />: The function being evaluated.</li>
                        </ul>

                        <p>
                            A limit describes what happens near a point. The
                            function does not necessarily need to be defined at
                            that point.
                        </p>

                        <h4>Example: Approaching a Hole</h4>

                        <ScrollMath
                            math="f(x)=\frac{x^2-4}{x-2}"
                            display
                        />

                        <p>Factor and simplify:</p>

                        <ScrollMath
                            math="\begin{aligned} f(x)&=\frac{(x-2)(x+2)}{x-2} \\ &=x+2,\quad x\ne2 \end{aligned}"
                            display
                        />

                        <Mafs
                            viewBox={{ x: [-4, 6], y: [-3, 8] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x + 2} color="#3b82f6" />
                            <Point
                                x={2}
                                y={4}
                                color="#ffffff"
                                svgCircleProps={{
                                    fill: "#ffffff",
                                    stroke: "#dc2626",
                                    strokeWidth: 2,
                                }}
                            />
                        </Mafs>

                        <p>
                            Although the original function is undefined at <InlineMath math=" x=2" />, the outputs approach 4.
                        </p>

                        <BoxedMath className="scroll-math" math="\displaystyle \lim_{x\to2}\frac{x^2-4}{x-2}=4" style={{ paddingTop: '10px'}} />
                    </div>

                    {/* ONE SIDED */}
                    <div id="section1-2" className="mx-5 mt-4">
                        <h3>One-Sided Limits</h3>

                        <p>
                            One-sided limits examine a function as the input
                            approaches from only one direction.
                        </p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to a^-}f(x)=L" />

                        <p><i>Approaching from the left (values less than a).</i></p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to a^+}f(x)=L" />

                        <p><i>Approaching from the right (values greater than a).</i></p>

                        <h4>Condition for a Two-Sided Limit</h4>

                        <BoxedMath className="scroll-math" math="\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=L" />

                        <p>
                            A two-sided limit exists when both one-sided limits
                            exist and are equal.
                        </p>

                        <h4 className="mt-3">Example</h4>

                        <ScrollMath
                            math="f(x)=\begin{cases}x+1,&x<2 \\ x+3,&x\ge2\end{cases}"
                            display
                        /><br />

                        <ScrollMath
                            math="\lim_{x\to2^-}f(x)=3 \qquad"
                            display
                        />

                        <ScrollMath
                            math="\lim_{x\to2^+}f(x)=5"
                            display
                        /><br />

                        <BoxedMath className="scroll-math" math="\lim_{x\to2}f(x)=\mathrm{DNE}" />

                        <p>
                            The two-sided limit <b>does not exist</b> because the
                            left-hand and right-hand limits are different.
                        </p>
                    </div>

                    {/* NUMERICAL LIMITS */}
                    <div id="section1-3" className="mx-5 mt-4">
                        <h3>Estimating Limits</h3>

                        <p>
                            Limits can be estimated using tables of values
                            or graphs.
                        </p>

                        <h4 className="mt-3">Example: Numerical Estimation</h4>

                        <ScrollMath
                            math="f(x)=\frac{x^2-9}{x-3}"
                            display
                        />

                        <table className="table table-bordered text-center">
                            <thead>
                                <tr>
                                    <th><InlineMath math="x" /></th>
                                    <th><InlineMath math="f(x)" /></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr><td>2.9</td><td>5.9</td></tr>
                                <tr><td>2.99</td><td>5.99</td></tr>
                                <tr><td>2.999</td><td>5.999</td></tr>
                                <tr><td>3.001</td><td>6.001</td></tr>
                                <tr><td>3.01</td><td>6.01</td></tr>
                                <tr><td>3.1</td><td>6.1</td></tr>
                            </tbody>
                        </table>

                        <p>
                            As x approaches 3 from both directions, the
                            function approaches 6.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="\displaystyle \lim_{x\to3}\frac{x^2-9}{x-3}=6"
                            style={{ paddingTop: "10px" }}
                        />

                        <p>
                            Tables and graphs provide estimates, but they do
                            not always prove that a limit exists.
                        </p>
                    </div>

                    {/* LIMIT LAWS */}
                    <div id="section1-4" className="mx-5 mt-4">
                        <h3>Limit Laws and Direct Substitution</h3>

                        <p>
                            Limit laws allow complicated limits to be evaluated
                            using simpler limits, provided the required limits
                            exist.
                        </p>

                        <div className="table-responsive">
                            <table className="table table-bordered align-middle">
                                <thead>
                                    <tr>
                                        <th>Law</th>
                                        <th>Formula</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Constant</td>
                                        <td><ScrollMath math="\lim_{x\to a}c=c" /></td>
                                    </tr>
                                    <tr>
                                        <td>Sum</td>
                                        <td><ScrollMath math="\lim(f+g)=\lim f+\lim g" /></td>
                                    </tr>
                                    <tr>
                                        <td>Difference</td>
                                        <td><ScrollMath math="\lim(f-g)=\lim f-\lim g" /></td>
                                    </tr>
                                    <tr>
                                        <td>Constant Multiple</td>
                                        <td><ScrollMath math="\lim(cf)=c\lim f" /></td>
                                    </tr>
                                    <tr>
                                        <td>Product</td>
                                        <td><ScrollMath math="\lim(fg)=(\lim f)(\lim g)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Quotient</td>
                                        <td>
                                            <ScrollMath math="\displaystyle \lim\frac{f}{g}=\frac{\lim f}{\lim g},\quad \lim g\ne0" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Power</td>
                                        <td><ScrollMath math="\lim[f(x)]^n=[\lim f(x)]^n" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h4 className="mt-3">Direct Substitution</h4>

                        <p>
                            If the function is continuous at the input, the
                            limit can be evaluated by substituting that input
                            directly.
                        </p>


                        <ScrollMath
                            math="\begin{aligned} &\lim_{x\to2}(3x^2-4x+1)=3(2)^2-4(2)+1 \\ &=12-8+1=5 \end{aligned}"
                            display
                        /><br/>

                        <BoxedMath math="\lim_{x\to2}(3x^2-4x+1)=5" />

                        <h4 className="mt-3">Indeterminate Form</h4>

                        <p>
                            If direct substitution produces the following form,
                            further algebra is required:
                        </p>

                        <BoxedMath math="\displaystyle \frac{0}{0}" />

                        <p>
                            This is an indeterminate form, not a final answer.
                            It does not mean the limit equals zero or does not
                            exist.
                        </p>
                    </div>

                    {/* FACTORING */}
                    <div id="section1-5" className="mx-5 mt-4">
                        <h3>Factoring and Rationalization</h3>

                        <p>
                            When direct substitution produces <InlineMath math="\displaystyle \frac00" />, simplifying the
                            expression may remove the problematic factor.
                        </p>

                        <h4 className="mt-3">Example 1: Factoring</h4>

                        <ScrollMath
                            math="\begin{aligned} &\lim_{x\to3}\frac{x^2-9}{x-3}=\lim_{x\to3}\frac{(x-3)(x+3)}{x-3} \\ &=\lim_{x\to3}(x+3) = 6 \end{aligned}"
                            display
                        /><br/>

                        <BoxedMath math="6" />

                        <h4 className="mt-3">Example 2: Rationalization</h4>

                        <ScrollMath
                            math="\lim_{x\to4}\frac{\sqrt{x}-2}{x-4}"
                            display
                        />

                        <p>Multiply by the conjugate:</p>

                        <ScrollMath
                            math="\begin{aligned} &\lim_{x\to4}\frac{\sqrt{x}-2}{x-4}\cdot\frac{\sqrt{x}+2}{\sqrt{x}+2} = \lim_{x\to4}\frac{x-4}{(x-4)(\sqrt{x}+2)} \\ &=\lim_{x\to4}\frac{1}{\sqrt{x}+2} \\ &=\frac14 \end{aligned}"
                            display
                        /><br/>
                        <BoxedMath math="\displaystyle \frac14" />

                        <h4 className="mt-3">Common Algebraic Identities</h4>

                        <ScrollMath
                            math="a^2-b^2=(a-b)(a+b)"
                            display
                        />

                        <ScrollMath
                            math="a^3-b^3=(a-b)(a^2+ab+b^2)"
                            display
                        />

                        <ScrollMath
                            math="a^3+b^3=(a+b)(a^2-ab+b^2)"
                            display
                        />
                    </div>

                    {/* INFINITE LIMITS */}
                    <div id="section1-6" className="mx-5 mt-4">
                        <h3>Infinite Limits</h3>

                        <p>
                            Infinite limits describe functions whose values
                            increase or decrease without bound as the input
                            approaches a particular value.
                        </p>

                        <BoxedMath math="\lim_{x\to a}f(x)=\infty" /><br/><br/>
                        <BoxedMath math="\lim_{x\to a}f(x)=-\infty" />

                        <h4>Example</h4>

                        <ScrollMath math="f(x)=\frac1{x^2}" display />

                        <Mafs
                            viewBox={{ x: [-4, 4], y: [-2, 10] }}
                            pan={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => 1 / (x * x)} color="#3b82f6" />
                        </Mafs>

                        <ScrollMath
                            math="\lim_{x\to0^-}\frac1{x^2}=\infty"
                            display
                        />

                        <ScrollMath
                            math="\lim_{x\to0^+}\frac1{x^2}=\infty"
                            display
                        />

                        <BoxedMath math="\displaystyle \lim_{x\to 0} \frac{1}{\vphantom{\Large A} x^2} = \infty" />

                        <p>
                            A vertical line <InlineMath math="x=a" /> is a
                            vertical asymptote if at least one of the
                            one-sided limits at a is positive or negative
                            infinity.
                        </p>

                        <p>
                            An infinite limit indicates unbounded behavior;
                            it is not a finite limit.
                        </p>
                    </div>

                    {/* LIMITS AT INFINITY */}
                    <div id="section1-7" className="mx-5 mt-4">
                        <h3>Limits at Infinity</h3>

                        <p>
                            Limits at infinity describe the long-term behavior
                            of a function as x increases or decreases without
                            bound.
                        </p>

                        <BoxedMath math="\lim_{x\to\infty}f(x)=L" /><br /><br />

                        <BoxedMath math="\lim_{x\to-\infty}f(x)=L" /><br /><br />

                        <h4>Rational Functions</h4>

                        <p>
                            Compare the highest powers of x in the numerator
                            and denominator.
                        </p>

                        <div className="table-responsive">
                            <table className="table table-bordered align-middle">
                                <thead>
                                    <tr>
                                        <th>Degree Comparison</th>
                                        <th>End Behavior</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Numerator smaller</td>
                                        <td>Limit is 0</td>
                                    </tr>
                                    <tr>
                                        <td>Degrees equal</td>
                                        <td>Ratio of leading coefficients</td>
                                    </tr>
                                    <tr>
                                        <td>Numerator larger</td>
                                        <td>No finite horizontal limit</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h4>Example</h4>

                        <ScrollMath
                            math="\lim_{x\to\infty}\frac{3x^2+2x-1}{x^2+4}"
                            display
                        />

                        <p>Divide every term by the highest power, <InlineMath math="x^2" />:</p>

                        <ScrollMath
                            math="\begin{aligned} \displaystyle &\lim_{x\to\infty} \frac{3+\frac{2}{x}-\frac{1}{\vphantom{x^{2^2}}x^2}}{1+\frac{4}{\vphantom{x^{2^2}}x^2}} = \frac{3+0-0}{1+0} \\ &=3 \end{aligned}"
                            display
                        /><br/>

                        <BoxedMath math="3" />

                        <p>
                            The horizontal asymptote is <InlineMath math=" y=3" />.
                        </p>

                        <h4>Example: Zero Horizontal Limit</h4>

                        <ScrollMath
                            math="\lim_{x\to\infty}\frac{5x+1}{x^2+3}=0"
                            display
                        />

                        <p>
                            A horizontal asymptote may be crossed by a graph.
                            It describes end behavior rather than a boundary
                            that cannot be crossed.
                        </p>
                    </div>

                    {/* TRIG LIMITS */}
                    <div id="section1-8" className="mx-5 mt-4">
                        <h3>Important Trigonometric Limits</h3>

                        <p>
                            Two important limits are used frequently when
                            deriving trigonometric derivatives.
                            Angles must be measured in radians.
                        </p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to0}\frac{\sin x}{x}=1" /> <br/><br/>

                        <BoxedMath className="scroll-math" math="\lim_{x\to0}\frac{1-\cos x}{x}=0" /> <br/><br/>

                        <h4>Example 1</h4>

                        <ScrollMath
                            math="\begin{aligned} &\lim_{x\to0}\frac{\sin(5x)}{x} =5 \cdot \lim_{x\to0}\frac{\sin(5x)}{5x} \\ &=5(1) = 5 \end{aligned}"
                            display
                        /><br/>

                        <BoxedMath math="5" />

                        <h4 className="mt-3">Example 2</h4>

                        <ScrollMath
                            math="\begin{aligned} &\lim_{x\to0}\frac{\sin(3x)}{7x} =\frac37 \cdot \lim_{x\to0}\frac{\sin(3x)}{3x} \\ &=\frac37(1) \end{aligned}"
                            display
                        /><br/>

                        <BoxedMath math="\displaystyle \frac37" />

                        <h4 className="mt-3">Graphical Interpretation</h4>

                        <Mafs
                            viewBox={{ x: [-8, 8], y: [-1, 1.5] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => x === 0 ? 1 : Math.sin(x) / x}
                                color="#3b82f6"
                            />
                            <Point
                                x={0}
                                y={1}
                                color="#ffffff"
                                svgCircleProps={{
                                    fill: "#ffffff",
                                    stroke: "#dc2626",
                                    strokeWidth: 2,
                                }}
                            />
                        </Mafs>

                        <p>
                            The graph approaches 1 from both sides of zero,
                            even though the original quotient is undefined
                            at zero.
                        </p>
                    </div>

                    {/* PRACTICE */}
                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="limits-practice"
                            problems={[
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to2}(x^2+3x)" />.</>,
                                    solution: <BoxedMath math="10" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to4}\frac{x^2-16}{x-4}" />.</>,
                                    solution: <BoxedMath math="8" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to2}\frac{x^3-8}{x-2}" />.</>,
                                    solution: <BoxedMath math="12" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to9}\frac{\sqrt{x}-3}{x-9}" />.</>,
                                    solution: <BoxedMath math="\frac16" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to0^+}\frac1x" />.</>,
                                    solution: <BoxedMath math="\infty" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to0}\frac1x" />.</>,
                                    solution: <>Does not exist. The one-sided limits approach opposite infinities.</>,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath display math="\lim_{x\to\infty}\frac{4x^2+3}{2x^2-1}" />.</>,
                                    solution: <BoxedMath math="2" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath display math="\lim_{x\to-\infty}\frac{7x+2}{x^2+1}" />.</>,
                                    solution: <BoxedMath math="0" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to0}\frac{\sin(8x)}{x}" />.</>,
                                    solution: <BoxedMath math="8" />,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\lim_{x\to0}\frac{1-\cos x}{x}" />.</>,
                                    solution: <BoxedMath math="0" />,
                                },
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 2 */}
                <section id="section2" className="mt-2">
                    <h2>Squeeze/Sandwich Theorem</h2>

                    {/* DEFINITION */}
                    <div id="section2-1" className="mx-5 mt-4">
                        <h3>Definition and Conditions</h3>

                        <p>
                            The Squeeze Theorem states that if a function is
                            trapped between two other functions that approach
                            the same limit, then the trapped function must
                            approach that limit as well.
                        </p>

                        <p>
                            Suppose the following inequality holds near a:
                        </p>

                        <BoxedMath className="scroll-math" math="g(x)\le f(x)\le h(x)" />

                        <p>And both outer functions approach the same value:</p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to a}g(x)=\lim_{x\to a}h(x)=L" />

                        <p>Then:</p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to a}f(x)=L" />

                        <h4>Conditions</h4>

                        <ol>
                            <li>
                                The middle function must be bounded between
                                the two outer functions near the input.
                            </li>
                            <li>
                                Both outer functions must approach the same
                                limit.
                            </li>
                            <li>
                                The inequalities must hold sufficiently close
                                to the input, excluding the input itself if
                                necessary.
                            </li>
                        </ol>

                        <h4>Visual Interpretation</h4>

                        <Mafs
                            viewBox={{ x: [-2, 2], y: [-2, 3] }}
                            pan={false}
                        >
                            <Coordinates.Cartesian />

                            <Plot.OfX
                                y={(x) => x * x}
                                color="#16a34a"
                            />

                            <Plot.OfX
                                y={(x) => -x * x}
                                color="#dc2626"
                            />

                            <Plot.OfX
                                y={(x) => x * x * Math.sin(5 * x)}
                                color="#3b82f6"
                            />

                            <Point x={0} y={0} color="#a855f7" />
                        </Mafs>

                        <ul>
                            <li><span style={{ color: "#16a34a" }}>Green:</span> Upper bound.</li>
                            <li><span style={{ color: "#3b82f6" }}>Blue:</span> Middle function.</li>
                            <li><span style={{ color: "#dc2626" }}>Red:</span> Lower bound.</li>
                            <li><span style={{ color: "#a855f7" }}>Purple:</span> Common limit.</li>
                        </ul>

                        <p>
                            As x approaches zero, both outer curves approach
                            zero. Therefore, the middle curve must also
                            approach zero.
                        </p>
                    </div>

                    {/* APPLICATION */}
                    <div id="section2-2" className="mx-5 mt-4">
                        <h3>Applying the Theorem</h3>

                        <h4>Example 1: Bounding a Function</h4>

                        <p>Suppose:</p>

                        <ScrollMath
                            math="2-x^2\le f(x)\le2+x^2"
                            display
                        />

                        <p>Evaluate the limits of both bounds:</p>

                        <ScrollMath
                            math="\lim_{x\to0}(2-x^2)=2"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to0}(2+x^2)=2"
                            display
                        />

                        <p>
                            Since both bounds approach 2:
                        </p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to0}f(x)=2" />

                        <h4>Example 2: Absolute Value Bounds</h4>

                        <p>Evaluate:</p>

                        <ScrollMath
                            math="\lim_{x\to0}x^2\cos\left(\frac1x\right)"
                            display
                        />

                        <p>Recall that:</p>

                        <ScrollMath
                            math="-1\le\cos\left(\frac1x\right)\le1"
                            display
                        />

                        <p>
                            Multiply the inequality by x². Since x² is
                            nonnegative, the inequality directions remain
                            unchanged.
                        </p>

                        <ScrollMath
                            math="-x^2\le x^2\cos\left(\frac1x\right)\le x^2"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to0}(-x^2)=0"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to0}x^2=0"
                            display
                        />

                        <BoxedMath className="scroll-math" math="\lim_{x\to0}x^2\cos\left(\frac1x\right)=0" />
                    </div>

                    {/* OSCILLATION */}
                    <div id="section2-3" className="mx-5 mt-4">
                        <h3>Oscillating Functions</h3>

                        <p>
                            An oscillating function repeatedly changes its
                            values. Some oscillating functions have limits,
                            while others do not.
                        </p>

                        <h4>Example 1: No Limit</h4>

                        <ScrollMath
                            math="f(x)=\sin\left(\frac1x\right)"
                            display
                        />

                        <Mafs
                            viewBox={{ x: [-1, 1], y: [-1.5, 1.5] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => Math.sin(1 / x)}
                                color="#3b82f6"
                            />
                        </Mafs>

                        <p>
                            As x approaches zero, the function continues to
                            oscillate between -1 and 1 without approaching
                            a single value.
                        </p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to0}\sin\left(\frac1x\right)=\mathrm{DNE}" />

                        <h4>Example 2: Oscillation with a Limit</h4>

                        <ScrollMath
                            math="f(x)=x\sin\left(\frac1x\right)"
                            display
                        />

                        <Mafs
                            viewBox={{ x: [-1, 1], y: [-1.2, 1.2] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />

                            <Plot.OfX
                                y={(x) => x}
                                color="#dc2626"
                                style="dashed"
                            />

                            <Plot.OfX
                                y={(x) => -x}
                                color="#dc2626"
                                style="dashed"
                            />

                            <Plot.OfX
                                y={(x) => x * Math.sin(1 / x)}
                                color="#3b82f6"
                            />
                        </Mafs>

                        <p>Since:</p>

                        <ScrollMath
                            math="-1\le\sin\left(\frac1x\right)\le1"
                            display
                        />

                        <p>
                            Using the absolute value of x accounts for both
                            positive and negative inputs:
                        </p>

                        <ScrollMath
                            math="-|x|\le x\sin\left(\frac1x\right)\le|x|"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to0}(-|x|)=0"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to0}|x|=0"
                            display
                        /><br/>

                        <BoxedMath className="scroll-math" math="\lim_{x\to0}x\sin\left(\frac1x\right)=0" />

                        <p>
                            The function still oscillates, but the amplitude
                            of the oscillation shrinks to zero.
                        </p>
                    </div>

                    {/* PRACTICE */}
                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="squeeze-practice"
                            problems={[
                                {
                                    prompt: <>
                                        If <ScrollMath math="-x^2\le f(x)\le x^2" />, find <ScrollMath math="\lim_{x\to0}f(x)" />.
                                    </>,
                                    solution: <BoxedMath math="0" />,
                                },
                                {
                                    prompt: <>
                                        If <ScrollMath math="4-x^2\le f(x)\le4+x^2" />, find the limit as x approaches zero.
                                    </>,
                                    solution: <BoxedMath math="4" />,
                                },
                                {
                                    prompt: <>
                                        Evaluate <ScrollMath math="\lim_{x\to0}x^2\sin\left(\frac1x\right)" />.
                                    </>,
                                    solution: <>
                                        <BoxedMath math="0" />
                                    </>,
                                },
                                {
                                    prompt: <>
                                        Evaluate <ScrollMath math="\lim_{x\to0}x^4\cos\left(\frac1x\right)" />.
                                    </>,
                                    solution: <BoxedMath math="0" />,
                                },
                                {
                                    prompt: <>
                                        Evaluate <ScrollMath math="\lim_{x\to0}x\cos\left(\frac1x\right)" />.
                                    </>,
                                    solution: <>
                                        <BoxedMath math="0" />
                                    </>,
                                },
                                {
                                    prompt: <>
                                        Does <ScrollMath math="\lim_{x\to0}\cos\left(\frac1x\right)" /> exist?
                                    </>,
                                    solution: <>No. The function oscillates without approaching a single value.</>,
                                },
                                {
                                    prompt: <>
                                        If the lower bound approaches 3 and the upper bound approaches 5, can the Squeeze Theorem determine the limit?
                                    </>,
                                    solution: <>No. The bounds must approach the same value.</>,
                                },
                                {
                                    prompt: <>
                                        Evaluate <ScrollMath math="\lim_{x\to0}x^2\sin\left(\frac2x\right)+7" />.
                                    </>,
                                    solution: <BoxedMath math="7" />,
                                },
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 3 */}
                <section id="section3" className="mt-2">
                    <h2>Continuity & the Intermediate Value Theorem</h2>

                    {/* CONTINUITY */}
                    <div id="section3-1" className="mx-5 mt-4">
                        <h3>Continuity at a Point</h3>

                        <p>
                            A function is continuous at a point when its
                            behavior near that point agrees with its actual
                            value at that point.
                        </p>

                        <p>
                            Informally, a continuous graph has no breaks at
                            the point being examined.
                        </p>

                        <h4>Three Conditions for Continuity</h4>

                        <ol>
                            <li>
                                The function is defined at the point:
                                <ScrollMath math="f(a)\text{ exists}" display />
                            </li>
                            <li>
                                The limit exists:
                                <ScrollMath math="\lim_{x\to a}f(x)\text{ exists}" display />
                            </li>
                            <li>
                                The limit equals the function value:
                                <ScrollMath math="\lim_{x\to a}f(x)=f(a)" display />
                            </li>
                        </ol>

                        <p>
                            All three conditions must be satisfied for
                            continuity at a point.
                        </p>

                        <BoxedMath className="scroll-math" math="\lim_{x\to a}f(x)=f(a)" />

                        <h4>Example 1: Continuous Function</h4>

                        <ScrollMath
                            math="f(x)=x^2+2x"
                            display
                        />

                        <p>Check continuity at x = 2.</p>

                        <ScrollMath
                            math="f(2)=2^2+2(2)=8"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to2}(x^2+2x)=8"
                            display
                        />

                        <p>
                            The function value and limit exist and are equal.
                            Therefore, the function is continuous at x = 2.
                        </p>

                        <h4>Example 2: Finding a Constant for Continuity</h4>

                        <ScrollMath
                            math="f(x)=\begin{cases}\frac{x^2-4}{x-2},&x\ne2 \\ k,&x=2\end{cases}"
                            display
                        />

                        <p>Find k so that the function is continuous at 2.</p>

                        <ScrollMath
                            math="\lim_{x\to2}\frac{x^2-4}{x-2} = \lim_{x\to2}(x+2) =4"
                            display
                        />

                        <p>For continuity:</p>

                        <ScrollMath
                            math="\lim_{x\to2}f(x)=f(2)"
                            display
                        />

                        <BoxedMath math="k=4" />
                    </div>

                    {/* DISCONTINUITIES */}
                    <div id="section3-2" className="mx-5 mt-4">
                        <h3>Types of Discontinuities</h3>

                        <p>
                            A discontinuity occurs when at least one condition
                            for continuity is not satisfied.
                        </p>

                        <h4>1. Removable Discontinuity</h4>

                        <p>
                            A removable discontinuity occurs when the
                            two-sided limit exists and is finite, but the
                            function is undefined at the point or has a
                            different value.
                        </p>

                        <ScrollMath
                            math="f(x)=\frac{x^2-1}{x-1}"
                            display
                        />

                        <Mafs
                            viewBox={{ x: [-4, 5], y: [-3, 6] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x + 1} color="#3b82f6" />
                            <Point
                                x={1}
                                y={2}
                                color="#ffffff"
                                svgCircleProps={{
                                    fill: "#ffffff",
                                    stroke: "#dc2626",
                                    strokeWidth: 2,
                                }}
                            />
                        </Mafs>

                        <p>
                            The hole can be filled by defining <InlineMath math=" f(1)=2" />.
                        </p>

                        <h4>2. Jump Discontinuity</h4>

                        <p>
                            A jump discontinuity occurs when the one-sided
                            limits exist and are finite but are not equal.
                        </p>

                        <ScrollMath
                            math="f(x)=\begin{cases}1,&x<0 \\ 3,&x\ge0\end{cases}"
                            display
                        />

                        <Mafs
                            viewBox={{ x: [-4, 4], y: [-1, 5] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />

                            <Line.Segment
                                point1={[-4, 1]}
                                point2={[0, 1]}
                                color="#3b82f6"
                            />

                            <Line.Segment
                                point1={[0, 3]}
                                point2={[4, 3]}
                                color="#3b82f6"
                            />

                            <Point
                                x={0}
                                y={1}
                                color="#ffffff"
                                svgCircleProps={{
                                    fill: "#ffffff",
                                    stroke: "#dc2626",
                                    strokeWidth: 2,
                                }}
                            />

                            <Point x={0} y={3} color="#16a34a" />
                        </Mafs>

                        <ScrollMath
                            className="scroll-math"
                            math="\lim_{x\to0^-}f(x)=1"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to0^+}f(x)=3"
                            display
                        /><br/>

                        <BoxedMath math="\lim_{x\to0}f(x)=\mathrm{DNE}" />

                        <h4>3. Infinite Discontinuity</h4>

                        <p>
                            An infinite discontinuity occurs when at least
                            one one-sided limit is positive or negative
                            infinity.
                        </p>

                        <ScrollMath math="f(x)=\frac1x" display />

                        <Mafs
                            viewBox={{ x: [-5, 5], y: [-6, 6] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => 1 / x} color="#3b82f6" />
                        </Mafs>

                        <ScrollMath
                            math="\lim_{x\to0^-}\frac1x=-\infty"
                            display
                        /><br/>

                        <ScrollMath
                            math="\lim_{x\to0^+}\frac1x=\infty"
                            display
                        /><br/>

                        <p>
                            The vertical asymptote is <InlineMath math=" x=0" />.
                        </p>

                        <h4>4. Oscillatory Discontinuity</h4>

                        <p>
                            A function may also be discontinuous because it
                            oscillates without approaching a single value.
                        </p>

                        <ScrollMath
                            math="f(x)=\sin\left(\frac1x\right)"
                            display
                        />

                        <p>
                            At x = 0, the function has no limit. This is
                            neither a removable, jump, nor infinite
                            discontinuity.
                        </p>
                    </div>

                    {/* CONTINUITY ON INTERVAL */}
                    <div id="section3-3" className="mx-5 mt-4">
                        <h3>Continuity on an Interval</h3>

                        <p>
                            A function is continuous on an open interval if
                            it is continuous at every point in that interval.
                        </p>

                        <BoxedMath math="(a,b)" />

                        <p>
                            A function is continuous on a closed interval
                            if it is continuous on the interior and satisfies
                            the appropriate one-sided continuity conditions
                            at both endpoints.
                        </p>

                        <BoxedMath math="[a,b]" /><br/>

                        <ul>
                            <li>
                                <ScrollMath
                                    math="\lim_{x\to a^+}f(x)=f(a)"
                                    display
                                />
                            </li>
                            <li>
                                <ScrollMath
                                    math="\lim_{x\to b^-}f(x)=f(b)"
                                    display
                                />
                            </li>
                        </ul>


                        <h4>Functions Continuous on Their Domains</h4>

                        <ul>
                            <li>Polynomial functions.</li>
                            <li>Rational functions.</li>
                            <li>Radical functions.</li>
                            <li>Exponential functions.</li>
                            <li>Logarithmic functions.</li>
                            <li>Trigonometric functions.</li>
                            <li>Inverse trigonometric functions.</li>
                        </ul>

                        <p>
                            These standard functions are continuous wherever
                            they are defined. Sums, products, quotients
                            (with nonzero denominator), and valid compositions
                            of continuous functions are also continuous.
                        </p>

                        <h4>Example 1: Polynomial</h4>

                        <ScrollMath
                            math="f(x)=x^3-4x+2"
                            display
                        />

                        <BoxedMath math="(-\infty,\infty)" />

                        <h4>Example 2: Rational Function</h4>

                        <ScrollMath
                            math="f(x)=\frac{x+1}{x^2-9}"
                            display
                        />

                        <p>Find where the denominator equals zero:</p>

                        <ScrollMath
                            math="x^2-9=0"
                            display
                        />

                        <ScrollMath
                            math="x=\pm3"
                            display
                        />

                        <p>The function is continuous on:</p>

                        <BoxedMath className="scroll-math" math="(-\infty,-3)\cup(-3,3)\cup(3,\infty)" />

                        <h4>Example 3: Radical Function</h4>

                        <ScrollMath
                            math="f(x)=\sqrt{x-2}"
                            display
                        />

                        <p>
                            The radicand must be nonnegative:
                        </p>

                        <ScrollMath
                            math="x-2\ge0"
                            display
                        />

                        <BoxedMath math="[2,\infty)" />

                        <p>
                            The function is right-continuous at the endpoint
                            x = 2 and continuous at every interior point.
                        </p>
                    </div>

                    {/* IVT */}
                    <div id="section3-4" className="mx-5 mt-4">
                        <h3>Intermediate Value Theorem</h3>

                        <p>
                            The Intermediate Value Theorem states that a
                            continuous function must take every value between
                            its outputs at two endpoints.
                        </p>

                        <p>
                            Suppose f is continuous on:
                        </p>

                        <BoxedMath math="[a,b]" />

                        <p>
                            If N is between f(a) and f(b), then there is
                            at least one number c in the interval such that:
                        </p>

                        <BoxedMath math="f(c)=N" />

                        <ScrollMath math="a\le c\le b" display />

                        <h4>Conditions</h4>

                        <ol>
                            <li>
                                The function must be continuous on the
                                closed interval.
                            </li>
                            <li>
                                The desired output must lie between the
                                endpoint outputs.
                            </li>
                        </ol>

                        <h4>Graphical Interpretation</h4>

                        <Mafs
                            viewBox={{ x: [-1, 5], y: [-1, 7] }}
                            pan={false}
                        >
                            <Coordinates.Cartesian />

                            <Plot.OfX
                                y={(x) => 0.2 * x * x + 0.7 * x + 1}
                                color="#3b82f6"
                            />

                            <Line.Segment
                                point1={[-4, 3]}
                                point2={[10, 3]}
                                color="#dc2626"
                                style="dashed"
                            />

                            <Point x={0} y={1} color="#16a34a" />
                            <Point x={4} y={7} color="#16a34a" />

                            <Point
                                x={(-0.7 + Math.sqrt(2.09)) / 0.4}
                                y={3}
                                color="#dc2626"
                            />
                        </Mafs>

                        <p>
                            The endpoint outputs are 1 and 7. Because the
                            function is continuous, it must take the value 3
                            somewhere between the endpoints.
                        </p>

                        <p>
                            The theorem guarantees at least one such point,
                            but does not necessarily identify its exact
                            location or guarantee uniqueness.
                        </p>
                    </div>

                    {/* ZEROS */}
                    <div id="section3-5" className="mx-5 mt-4">
                        <h3>Finding and Verifying Zeros</h3>

                        <p>
                            A zero of a function is an input at which the
                            output equals zero.
                        </p>

                        <BoxedMath math="f(c)=0" />

                        <p>
                            A special case of the Intermediate Value Theorem
                            guarantees a zero when a continuous function has
                            endpoint outputs of opposite signs.
                        </p>

                        <BoxedMath math="f(a)f(b)<0" />

                        <h4>Example 1: Verifying a Zero Exists</h4>

                        <ScrollMath
                            math="f(x)=x^3+x-1"
                            display
                        />

                        <p>
                            Determine whether a zero exists between 0 and 1.
                        </p>

                        <ScrollMath
                            math="f(0)=0^3+0-1=-1"
                            display
                        /><br/>

                        <ScrollMath
                            math="f(1)=1^3+1-1=1"
                            display
                        /><br/>

                        <Mafs
                            viewBox={{ x: [-1.5, 2], y: [-4, 5] }}
                            pan={false}
                        >
                            <Coordinates.Cartesian />

                            <Plot.OfX
                                y={(x) => x ** 3 + x - 1}
                                color="#3b82f6"
                            />

                            <Point x={0} y={-1} color="#dc2626" />
                            <Point x={1} y={1} color="#16a34a" />
                            <Point x={-1} y={-3} color="#16a34a" />
                        </Mafs>

                        <p>
                            The function is a polynomial, so it is
                            continuous. Its endpoint outputs have opposite
                            signs.
                        </p>

                        <BoxedMath math="-1<0<1" />

                        <p>
                            Therefore, at least one zero exists in (0,1).
                        </p>

                        <h4>Example 2: When the Theorem Cannot Be Applied</h4>

                        <ScrollMath
                            math="f(x)=\frac1x"
                            display
                        /><br/>

                        <ScrollMath
                            math="f(-1)=-1"
                            display
                        /><br/>

                        <ScrollMath
                            math="f(1)=1"
                            display
                        /><br/>

                        <p>
                            Although the endpoint outputs have opposite
                            signs, the function is not continuous on [-1,1]
                            because it is undefined at zero.
                        </p>

                        <p>
                            The Intermediate Value Theorem cannot be applied
                            here, and this function has no zeros.
                        </p>

                        <p>
                            Opposite endpoint signs are sufficient for
                            guaranteeing a zero when continuity holds, but
                            they are not necessary. A function may have a
                            zero even when its endpoint outputs have the
                            same sign.
                        </p>
                    </div>

                    {/* PRACTICE */}
                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="continuity-practice"
                            problems={[
                                {
                                    prompt: <>
                                        Is <ScrollMath math="f(x)=x^2-3x" /> continuous at x = 2?
                                    </>,
                                    solution: <>
                                        <ScrollMath math="f(2)=-2" display /><br/>
                                        <ScrollMath math="\lim_{x\to2}f(x)=-2" display /><br/>
                                        Yes, all three continuity conditions are satisfied.
                                    </>,
                                },
                                {
                                    prompt: <>
                                        Classify the discontinuity of <ScrollMath math="f(x)=\frac{x^2-25}{x-5}" /> at x = 5.
                                    </>,
                                    solution: <>Removable discontinuity. The limit is 10.</>,
                                },
                                {
                                    prompt: <>
                                        Classify the discontinuity of <ScrollMath math="f(x)=\frac1{x-3}" /> at x = 3.
                                    </>,
                                    solution: <>Infinite discontinuity.</>,
                                },
                                {
                                    prompt: <>
                                        Find the intervals on which <ScrollMath math="f(x)=\frac1{x^2-4}" /> is continuous.
                                    </>,
                                    solution: <BoxedMath math="(-\infty,-2)\cup(-2,2)\cup(2,\infty)" />,
                                },
                                {
                                    prompt: <>
                                        Find the interval on which <ScrollMath math="f(x)=\sqrt{5-x}" /> is continuous.
                                    </>,
                                    solution: <BoxedMath math="(-\infty,5]" />,
                                },
                                {
                                    prompt: <>
                                        If f is continuous on [1,4], with f(1) = 2 and f(4) = 8, must f take the value 5?
                                    </>,
                                    solution: <>Yes, by the Intermediate Value Theorem.</>,
                                },
                                {
                                    prompt: <>
                                        Use the IVT to show that <ScrollMath math="f(x)=x^3-2x-5" /> has a zero in (2,3).
                                    </>,
                                    solution: <>
                                        <ScrollMath math="f(2)=-1" display /><br/>
                                        <ScrollMath math="f(3)=16" display /><br/>
                                        The polynomial is continuous and the endpoint outputs have opposite signs. Therefore, a zero exists in (2,3).
                                    </>,
                                },
                                {
                                    prompt: <>
                                        Can the IVT be applied to <ScrollMath math="f(x)=\frac1{x-2}" /> on [1,3]?
                                    </>,
                                    solution: <>No. The function is undefined at x = 2 and is not continuous on the closed interval.</>,
                                },
                                {
                                    prompt: <>
                                        Does the IVT guarantee a zero of <ScrollMath math="f(x)=x^2-1" /> on [0,2]?
                                    </>,
                                    solution: <>
                                        <ScrollMath math="f(0)=-1" display /><br/>
                                        <ScrollMath math="f(2)=3" display /><br/>
                                        Yes. The function is continuous and has opposite endpoint signs. Its zero is x = 1.
                                    </>,
                                },
                            ]}
                        />
                    </div>
                </section>

            </div>
        </>
    );
}