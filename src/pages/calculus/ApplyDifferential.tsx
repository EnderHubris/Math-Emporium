import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";
import { InlineMath } from "react-katex";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Min & Max Values of Functions",
        subsections: [
            { id: "section1-1", title: "Critical Points & Inflection Points" },
            { id: "section1-2", title: "Extreme Value Theorem" },
            { id: "section1-3", title: "Fermat's Theorem" },
            { id: "section1-4", title: "Closed Interval Method" }
        ]
    },
    {
        id: "section2",
        title: "Mean Value Theorem",
        subsections: [
            { id: "section2-1", title: "Rolle's Theorem" },
            { id: "section2-2", title: "Solving the Mean Value Theorem" }
        ]
    },
    {
        id: "section3",
        title: "Derivatives & the Shape of Graphs",
        subsections: [
            { id: "section3-1", title: "Increasing & Decreasing Functions" },
            { id: "section3-2", title: "Concavity & Inflection Points" }
        ]
    },
    {
        id: "section4",
        title: "Sketching Curves",
        subsections: [
            { id: "section4-1", title: "Finding Minima & Maxima on Open Intervals" }
        ]
    },
    {
        id: "section5",
        title: "Optimization",
        subsections: [
            { id: "section5-1", title: "Objective & Constraint Equations" },
            { id: "section5-2", title: "Revenue, Cost & Profit" },
            { id: "section5-3", title: "Maximizing Profit" }
        ]
    },
    {
        id: "section6",
        title: "Newton's Method",
        subsections: []
    },
    {
        id: "section7",
        title: "Anti-Derivatives (Integrals)",
        subsections: [
            { id: "section7-1", title: "Basic Integration Rules" },
            { id: "section7-2", title: "Finding General Solutions" }
        ]
    }
];

export default function ApplyDifferential() {
    return (
        <>
            <h1>Applications of Differentiation</h1>

            <p className="text-muted">
                Learn how derivatives can be used to analyze functions,
                find extreme values, solve optimization problems, and
                approximate solutions.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* SECTION 1: MIN & MAX VALUES */}
                <section id="section1">
                    <h2>Min &amp; Max Values of Functions</h2>

                    <div id="section1-1" className="mx-5 mt-4">
                        <h3>Critical Points &amp; Inflection Points</h3>

                        <p>
                            A <b>critical point</b> is a point where the derivative
                            is zero or does not exist, provided the point is inside
                            the domain of the function.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="f'(x)=0 \text{ or } \text{DNE}"
                        />

                        <p>
                            Critical points are important because they can
                            represent local minimum or maximum values.
                        </p>

                        <p>
                            An <b>inflection point</b> is a point where the
                            concavity of a function changes. We can use the
                            second derivative to help locate possible inflection
                            points.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="f''(x)=0 \text{ or } \text{DNE}"
                        />

                        <p>
                            A possible inflection point must be checked to make
                            sure the concavity actually changes.
                        </p>

                        <h4>Example:</h4>
                        <p>Find the critical points and possible inflection points of:</p>

                        <ScrollMath display math="f(x)=x^3-3x" />

                        <p>First, find the first derivative:</p>

                        <ScrollMath display math="f'(x)=3x^2-3" />

                        <p>Set the derivative equal to zero:</p>

                        <ScrollMath display math="3x^2-3=0 \rightarrow 3(x^2-1) = 0" /><br/>

                        <p>Focus on the binomial (solve for x):</p>
                        <ScrollMath display math="x^2=1 \implies x=\pm1" />

                        <p>
                            The critical points occur at <InlineMath math="x=-1" /> and <InlineMath math="x=1" />.
                            Find their corresponding function values:
                        </p>

                        <ScrollMath display math="f(-1)=2 \quad f(1)=-2 \rightarrow" />

                        <BoxedMath
                            className="scroll-math"
                            math="(-1,2)\quad\text{and}\quad(1,-2)"
                        />

                        <p>Now find the second derivative:</p>

                        <ScrollMath display math="f''(x)=6x" />

                        <p>Set it equal to zero:</p>

                        <ScrollMath display math="6x=0 \implies x=0" />

                        <p>Check the concavity on either side of zero:</p>

                        <ScrollMath display math="f''(-1)=-6 \quad f''(1)=6" />

                        <p>
                            The concavity changes from down to up, so there is
                            an inflection point at:
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="(0,0)"
                        />
                    </div>

                    <div id="section1-2" className="mx-5 mt-4">
                        <h3>Extreme Value Theorem</h3>

                        <p>
                            The <b>Extreme Value Theorem</b> states that if a
                            function is continuous on a closed interval <InlineMath math="[a,b]" />,
                            then it must have both an absolute minimum and an absolute maximum on
                            that interval.
                        </p>

                        <p>
                            In other words, the highest and lowest function
                            values must exist somewhere on the interval.
                        </p>

                        <p>For the theorem to apply, the function must be:</p>

                        <ul>
                            <li>Continuous on the entire interval.</li>
                            <li>Defined on a closed interval.</li>
                        </ul>

                        <p>
                            A closed interval includes both endpoints, while
                            an open interval does not.
                        </p>

                        <ScrollMath display math="[a,b]\qquad (a,b)" />

                        <p>
                            The theorem guarantees that the extrema exist,
                            but it does not tell us where they occur.
                        </p>
                    </div>

                    <div id="section1-3" className="mx-5 mt-4">
                        <h3>Fermat's Theorem</h3>

                        <p>
                            <b>Fermat's Theorem</b> states that if a function
                            has a local minimum or maximum at <InlineMath math="c" />,
                            and if <InlineMath math="f'(c)" /> exists and is 0.
                        </p>

                        <p>
                            This gives us a way to find possible local
                            minimum and maximum values.
                        </p>

                        <p>
                            Remember that a derivative equal to zero does
                            not guarantee a minimum or maximum. It only
                            identifies a possible location.
                        </p>

                        <h4>Example:</h4>
                        <p>Find the critical numbers of:</p>

                        <ScrollMath display math="f(x)=x^2-4x+3" />

                        <p>Differentiate:</p>

                        <ScrollMath display math="f'(x)=2x-4" />

                        <p>Set the derivative equal to zero:</p>

                        <ScrollMath display math="2x-4=0" />

                        <BoxedMath
                            className="scroll-math"
                            math="x=2"
                        />

                        <p>
                            The critical point is at <InlineMath math="x=2" />.
                            Its function value is:
                        </p>

                        <ScrollMath display math="f(2)=2^2-4(2)+3=-1" />

                        <p>
                            Therefore, the critical point is <InlineMath math="(2,-1)" />.
                        </p>
                    </div>

                    <div id="section1-4" className="mx-5 mt-4">
                        <h3>Closed Interval Method (Min-Max 1)</h3>

                        <p>
                            The <b>closed interval method</b> finds the absolute
                            minimum and maximum of a continuous function on
                            a closed interval.
                        </p>

                        <p>Follow these steps:</p>

                        <ol>
                            <li>Find the derivative of the function.</li>
                            <li>Find all critical numbers inside the interval.</li>
                            <li>Evaluate the function at each critical number.</li>
                            <li>Evaluate the function at both endpoints.</li>
                            <li>Compare the values to find the absolute minimum and maximum.</li>
                        </ol>

                        <h4>Example:</h4>
                        <p>
                            Find the absolute minimum and maximum of <InlineMath math="f(x)=x^3-3x" /> on <InlineMath math="[0,3]" />.
                        </p>

                        <p>First, find the derivative:</p>

                        <ScrollMath display math="f'(x)=3x^2-3" />

                        <p>Set the derivative equal to zero:</p>

                        <ScrollMath display math="3x^2-3=0 \rightarrow 3(x^2-1) = 0" /><br/>
                        <ScrollMath display math="x=\pm1" />

                        <p>
                            Only <InlineMath math="x=1" /> is inside the
                            interval <InlineMath math="[0,3]" />.
                        </p>

                        <p>Evaluate the function at the critical number and endpoints:</p>

                        <ScrollMath display math="f(0)=0" /><br/>
                        <ScrollMath display math="f(1)=-2" /><br/>
                        <ScrollMath display math="f(3)=18" /><br/>

                        <p>Compare the values:</p>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{Absolute minimum}=-2\text{ at }x=1"
                        /><br/><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{Absolute maximum}=18\text{ at }x=3"
                        />
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="apply-differential-practice-1"
                            problems={[
                                {
                                    prompt: <>Find the critical numbers of <InlineMath math="f(x)=x^2-6x+5" />.</>,
                                    solution: <InlineMath math="x=3" />
                                },
                                {
                                    prompt: <>Find the critical numbers of <InlineMath math="f(x)=x^3-12x" />.</>,
                                    solution: <InlineMath math="x=-2,\ 2" />
                                },
                                {
                                    prompt: <>Find the possible inflection point of <InlineMath math="f(x)=x^3+6x^2" />.</>,
                                    solution: <InlineMath math="(-2,16)" />
                                },
                                {
                                    prompt: <>Find the absolute minimum and maximum of <InlineMath math="f(x)=x^2-4x+1" /> on <InlineMath math="[0,5]" />.</>,
                                    solution: <>Minimum: <InlineMath math="-3" /> at <InlineMath math="x=2" />; maximum: <InlineMath math="6" /> at <InlineMath math="x=5" />.</>
                                },
                                {
                                    prompt: <>Find the absolute minimum and maximum of <InlineMath math="f(x)=x^3-3x^2" /> on <InlineMath math="[0,3]" />.</>,
                                    solution: <>Minimum: <InlineMath math="-4" /> at <InlineMath math="x=2" />; maximum: <InlineMath math="0" /> at <InlineMath math="x=0,3" />.</>
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 2: MEAN VALUE THEOREM */}
                <section id="section2">
                    <h2>Mean Value Theorem</h2>

                    <div id="section2-1" className="mx-5 mt-4">
                        <h3>Rolle's Theorem</h3>

                        <p>
                            <b>Rolle's Theorem</b> states that if a function
                            is continuous on <InlineMath math="[a,b]" />,
                            differentiable on <InlineMath math="(a,b)" />,
                            and has equal values at both endpoints, then
                            there must be at least one point inside the
                            interval where the derivative is zero.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="f(a)=f(b)\implies f'(c)=0"
                        />

                        <p>The three conditions are:</p>

                        <ol>
                            <li>The function is continuous on <InlineMath math="[a,b]" />.</li>
                            <li>The function is differentiable on <InlineMath math="(a,b)" />.</li>
                            <li>The endpoints have equal function values.</li>
                        </ol>

                        <h4>Example:</h4>
                        <p>
                            Find the value of <InlineMath math="c" /> guaranteed
                            by Rolle's Theorem for <InlineMath math="f(x)=x^2-4" /> on <InlineMath math="[-2,2]" />.
                        </p>

                        <p>Check the endpoint values:</p>

                        <ScrollMath display math="f(-2)=(-2)^2-4=0" /><br/>
                        <ScrollMath display math="f(2)=2^2-4=0" />

                        <p>Since the function is continuous and differentiable, Rolle's Theorem applies.</p>

                        <p>Find the derivative:</p>

                        <ScrollMath display math="f'(x)=2x" />

                        <p>Set the derivative equal to zero:</p>

                        <ScrollMath display math="2x=0 \rightarrow" />

                        <BoxedMath
                            className="scroll-math"
                            math="c=0"
                        />
                    </div>

                    <div id="section2-2" className="mx-5 mt-4">
                        <h3>Solving the Mean Value Theorem</h3>

                        <p>
                            The <b>Mean Value Theorem (MVT)</b> states that
                            if a function is continuous on <InlineMath math="[a,b]" /> and differentiable
                            on <InlineMath math="(a,b)" />, then there is
                            at least one value <InlineMath math="c" /> inside
                            the interval where the instantaneous rate of
                            change equals the average rate of change.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="f'(c)=\frac{f(b)-f(a)}{b-a}"
                        />

                        <h4>Example:</h4>
                        <p>
                            Find the value of <InlineMath math="c" /> guaranteed
                            by the Mean Value Theorem for <InlineMath math="f(x)=x^2" /> on <InlineMath math="[1,3]" />.
                        </p>

                        <p>First, find the average rate of change:</p>

                        <ScrollMath display math="\frac{f(3)-f(1)}{3-1}" />

                        <ScrollMath display math="=\frac{9-1}{2}=4" />

                        <p>Find the derivative:</p>

                        <ScrollMath display math="f'(x)=2x" />

                        <p>Set the derivative equal to the average rate:</p>

                        <ScrollMath display math="2c=4" />

                        <BoxedMath
                            className="scroll-math"
                            math="c=2"
                        />
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="apply-differential-practice-2"
                            problems={[
                                {
                                    prompt: <>Use Rolle's Theorem to find <InlineMath math="c" /> for <InlineMath math="f(x)=x^2-9" /> on <InlineMath math="[-3,3]" />.</>,
                                    solution: <InlineMath math="c=0" />
                                },
                                {
                                    prompt: <>Use Rolle's Theorem to find <InlineMath math="c" /> for <InlineMath math="f(x)=x^2-6x+8" /> on <InlineMath math="[2,4]" />.</>,
                                    solution: <InlineMath math="c=3" />
                                },
                                {
                                    prompt: <>Find <InlineMath math="c" /> using the Mean Value Theorem for <InlineMath math="f(x)=x^2+1" /> on <InlineMath math="[1,3]" />.</>,
                                    solution: <InlineMath math="c=2" />
                                },
                                {
                                    prompt: <>Find <InlineMath math="c" /> using the Mean Value Theorem for <InlineMath math="f(x)=x^3" /> on <InlineMath math="[0,2]" />.</>,
                                    solution: <InlineMath math="c=\frac{2}{\sqrt{3}}" />
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 3: DERIVATIVES & SHAPE OF GRAPHS */}
                <section id="section3">
                    <h2>Derivatives &amp; the Shape of Graphs</h2>

                    <div id="section3-1" className="mx-5 mt-4">
                        <h3>Increasing &amp; Decreasing Functions</h3>

                        <p>
                            The first derivative tells us whether a function
                            is increasing or decreasing.
                        </p>

                        <BoxedMath className="scroll-math" math="f'(x)>0\implies\text{Increasing}" /><br/><br/>
                        <BoxedMath className="scroll-math" math="f'(x)<0\implies\text{Decreasing}" /><br/><br/>

                        <p>
                            To determine where a function increases or
                            decreases, find its critical numbers and test
                            the sign of the derivative on each interval.
                        </p>

                        <h4>Example:</h4>
                        <p>Determine where the function is increasing and decreasing:</p>

                        <ScrollMath display math="f(x)=x^3-3x" />

                        <p>Find the first derivative:</p>

                        <ScrollMath display math="f'(x)=3x^2-3" />

                        <p>Find the critical numbers:</p>

                        <ScrollMath display math="3x^2-3=0\implies x=-1,\ 1" />

                        <p>Test the derivative on each interval:</p>

                        <ScrollMath display math="f'(-2)=9>0" />
                        <ScrollMath display math="f'(0)=-3<0" />
                        <ScrollMath display math="f'(2)=9>0" />

                        <p>Number line for the first derivative:</p>

                        <div className="d-flex justify-content-center my-4">
                            <svg viewBox="0 0 500 105" width="100%" style={{ maxWidth: "500px" }}>
                                <line x1="25" y1="55" x2="475" y2="55" stroke="var(--bs-body-color)" strokeWidth="2" />
                                <path d="M 465 49 L 475 55 L 465 61" fill="none" stroke="var(--bs-body-color)" strokeWidth="2" />

                                <line x1="175" y1="37" x2="175" y2="68" stroke="var(--bs-body-color)" strokeWidth="2" />
                                <line x1="325" y1="37" x2="325" y2="68" stroke="var(--bs-body-color)" strokeWidth="2" />

                                <circle cx="175" cy="55" r="5" fill="var(--bs-body-color)" />
                                <circle cx="325" cy="55" r="5" fill="var(--bs-body-color)" />

                                <text x="100" y="28" textAnchor="middle" fill="var(--bs-body-color)" fontSize="16">+</text>
                                <text x="250" y="28" textAnchor="middle" fill="var(--bs-body-color)" fontSize="16">−</text>
                                <text x="400" y="28" textAnchor="middle" fill="var(--bs-body-color)" fontSize="16">+</text>

                                <text x="175" y="88" textAnchor="middle" fill="var(--bs-body-color)" fontSize="14">-1</text>
                                <text x="325" y="88" textAnchor="middle" fill="var(--bs-body-color)" fontSize="14">1</text>
                            </svg>
                        </div>
                        
                        <ul>
                            <li>(<b>+</b>) indicates opening upwards</li>
                            <li>(<b>−</b>) indicates opening downwards</li>
                        </ul>

                        <p>Therefore:</p>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{Increasing: }(-\infty,-1)\cup(1,\infty)"
                        /><br/><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{Decreasing: }(-1,1)"
                        /><br/><br/>

                        <p>
                            Notice that the function changes from increasing
                            to decreasing at <InlineMath math="x=-1" />,
                            creating a local maximum. It changes from
                            decreasing to increasing at <InlineMath math="x=1" />, creating a local minimum.
                        </p>
                    </div>

                    <div id="section3-2" className="mx-5 mt-4">
                        <h3>Concavity &amp; Inflection Points</h3>

                        <p>
                            The second derivative tells us the concavity
                            of a function.
                        </p>

                        <BoxedMath className="scroll-math" math="f''(x)>0\implies\text{Concave up}" /><br/><br/>
                        <BoxedMath className="scroll-math" math="f''(x)<0\implies\text{Concave down}" /><br/><br/>

                        <p>
                            A function is concave up when its graph bends
                            upward, and concave down when its graph bends
                            downward.
                        </p>

                        <h4>Example:</h4>
                        <p>Determine the concavity of:</p>

                        <ScrollMath display math="f(x)=x^3-3x" />

                        <p>Find the second derivative:</p>

                        <ScrollMath display math="f'(x)=3x^2-3" />
                        <ScrollMath display math="f''(x)=6x" />

                        <p>Find the possible inflection point:</p>

                        <ScrollMath display math="6x=0\implies x=0" />

                        <p>Test the sign on either side:</p>

                        <ScrollMath display math="f''(-1)=-6<0" />
                        <ScrollMath display math="f''(1)=6>0" />

                        <p>Number line for the second derivative:</p>

                        <div className="d-flex justify-content-center my-4">
                            <svg viewBox="0 0 500 105" width="100%" style={{ maxWidth: "500px" }}>
                                <line x1="25" y1="55" x2="475" y2="55" stroke="var(--bs-body-color)" strokeWidth="2" />
                                <path d="M 465 49 L 475 55 L 465 61" fill="none" stroke="var(--bs-body-color)" strokeWidth="2" />

                                <line x1="250" y1="37" x2="250" y2="68" stroke="var(--bs-body-color)" strokeWidth="2" />
                                <circle cx="250" cy="55" r="5" fill="var(--bs-body-color)" />

                                <text x="125" y="28" textAnchor="middle" fill="var(--bs-body-color)" fontSize="16">−</text>
                                <text x="375" y="28" textAnchor="middle" fill="var(--bs-body-color)" fontSize="16">+</text>

                                <text x="250" y="88" textAnchor="middle" fill="var(--bs-body-color)" fontSize="14">0</text>
                            </svg>
                        </div>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{Concave down: }(-\infty,0)"
                        /><br/><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{Concave up: }(0,\infty)"
                        /><br/><br/>

                        <p>
                            Since the concavity changes at zero, the
                            inflection point is <InlineMath math="(0,0)" />.
                        </p>
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="apply-differential-practice-3"
                            problems={[
                                {
                                    prompt: <>Determine the intervals where <InlineMath math="f(x)=x^2-4x" /> is increasing and decreasing.</>,
                                    solution: <>Decreasing: <InlineMath math="(-\infty,2)" />; increasing: <InlineMath math="(2,\infty)" />.</>
                                },
                                {
                                    prompt: <>Determine the intervals where <InlineMath math="f(x)=x^3-12x" /> is increasing and decreasing.</>,
                                    solution: <>Increasing: <InlineMath math="(-\infty,-2)\cup(2,\infty)" />; decreasing: <InlineMath math="(-2,2)" />.</>
                                },
                                {
                                    prompt: <>Determine the concavity of <InlineMath math="f(x)=x^3+3x^2" />.</>,
                                    solution: <>Concave down: <InlineMath math="(-\infty,-1)" />; concave up: <InlineMath math="(-1,\infty)" />.</>
                                },
                                {
                                    prompt: <>Find the inflection point of <InlineMath math="f(x)=x^3-6x^2+9x" />.</>,
                                    solution: <InlineMath math="(2,2)" />
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 4: SKETCHING CURVES */}
                <section id="section4">
                    <h2>Sketching Curves</h2>

                    <div id="section4-1" className="mx-5 mt-4">
                        <h3>Finding Minima &amp; Maxima on Open Intervals (Min-Max 2)</h3>

                        <p>
                            When finding minimum and maximum values on an
                            open interval, the endpoints are not included.
                            This means the function does not necessarily
                            reach its highest or lowest possible value.
                        </p>

                        <p>
                            Unlike the closed interval method, we cannot
                            automatically include the endpoint values when
                            comparing possible extrema.
                        </p>

                        <h4>Example 1:</h4>
                        <p>
                            Find the absolute minimum and maximum of <InlineMath math="f(x)=x^2" /> on <InlineMath math="(1,3)" />.
                        </p>

                        <p>Find the derivative:</p>

                        <ScrollMath display math="f'(x)=2x" />

                        <p>Set the derivative equal to zero:</p>

                        <ScrollMath display math="2x=0\implies x=0" />

                        <p>
                            There are no critical numbers inside <InlineMath math="(1,3)" />.
                        </p>

                        <p>
                            The function is increasing throughout the
                            interval. Its values approach 1 near the
                            left endpoint and 9 near the right endpoint,
                            but neither endpoint is included.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{No absolute minimum or maximum}"
                        />

                        <p>
                            The function has an infimum of 1 and a
                            supremum of 9, but neither value is reached.
                        </p>

                        <h4>Example 2:</h4>
                        <p>
                            Find the absolute minimum and maximum of <InlineMath math="f(x)=-(x-2)^2" /> on <InlineMath math="(0,4)" />.
                        </p>

                        <p>Find the derivative:</p>

                        <ScrollMath display math="f'(x)=-2(x-2)" />

                        <p>Set the derivative equal to zero:</p>

                        <ScrollMath display math="-2(x-2)=0\implies x=2" />

                        <p>Evaluate the critical point:</p>

                        <ScrollMath display math="f(2)=0" />

                        <p>
                            The function reaches its highest value at <InlineMath math="x=2" />. As the input approaches
                            either endpoint, the function approaches -4,
                            but never reaches it.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{Absolute maximum}=0\text{ at }x=2"
                        /><br/><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\text{No absolute minimum}"
                        />
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="apply-differential-practice-4"
                            problems={[
                                {
                                    prompt: <>Find the absolute minimum and maximum of <InlineMath math="f(x)=x^2" /> on <InlineMath math="(-2,3)" />.</>,
                                    solution: <>Neither an absolute minimum nor an absolute maximum exists.</>
                                },
                                {
                                    prompt: <>Find the absolute minimum and maximum of <InlineMath math="f(x)=-(x-1)^2+4" /> on <InlineMath math="(-1,3)" />.</>,
                                    solution: <>Absolute maximum: <InlineMath math="4" /> at <InlineMath math="x=1" />; no absolute minimum.</>
                                },
                                {
                                    prompt: <>Find the absolute minimum and maximum of <InlineMath math="f(x)=x^2-4x" /> on <InlineMath math="(0,4)" />.</>,
                                    solution: <>Absolute minimum: <InlineMath math="-4" /> at <InlineMath math="x=2" />; no absolute maximum.</>
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 5: OPTIMIZATION */}
                <section id="section5">
                    <h2>Optimization</h2>

                    <div id="section5-1" className="mx-5 mt-4">
                        <h3>Objective &amp; Constraint Equations</h3>

                        <p>
                            <b>Optimization</b> is the process of finding
                            the largest or smallest possible value of a
                            quantity.
                        </p>

                        <p>
                            Optimization problems usually involve two
                            important equations:
                        </p>

                        <ul>
                            <li>
                                <b>Objective equation:</b> The quantity
                                we want to maximize or minimize.
                            </li>
                            <li>
                                <b>Constraint equation:</b> A relationship
                                that connects the variables in the problem.
                            </li>
                        </ul>

                        <p>
                            We use the constraint equation to rewrite the
                            objective equation in terms of one variable.
                            Then we differentiate the objective equation
                            and find its critical numbers.
                        </p>

                        <h4>Example:</h4>
                        <p>
                            A rectangle has a perimeter of 40 units.
                            Find the dimensions that give it the largest
                            possible area.
                        </p>

                        <p>Start with the objective equation:</p>

                        <ScrollMath display math="A=lw" />

                        <p>The perimeter is our constraint:</p>

                        <ScrollMath display math="2l+2w=40" />

                        <p>Solve for the width:</p>

                        <ScrollMath display math="w=20-l" />

                        <p>Substitute into the area equation:</p>

                        <ScrollMath display math="A(l)=l(20-l)" /><br/>

                        <ScrollMath display math="A(l)=20l-l^2" />

                        <p>Differentiate and find the critical number:</p>

                        <ScrollMath display math="A'(l)=20-2l" /><br/>
                        <ScrollMath display math="20-2l=0\implies l=10" />

                        <p>Find the width:</p>

                        <ScrollMath display math="w=20-10=10" /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="l=10,\quad w=10"
                        /><br/><br/>

                        <p>
                            The rectangle with the largest area is a square
                            with an area of 100 square units.
                        </p>
                    </div>

                    <div id="section5-2" className="mx-5 mt-4">
                        <h3>Revenue, Cost &amp; Profit</h3>

                        <p>
                            In business applications, derivatives can be
                            used to analyze revenue, cost, and profit.
                            The following formulas are commonly used:
                        </p>

                        <p><b>Price:</b> The price charged for each item.</p>

                        <ScrollMath display math="p(x)=\text{price per item}" />

                        <p><b>Revenue:</b> The total money earned from selling items.</p>

                        <ScrollMath display math="R(x)=x\cdot p(x)" />

                        <p><b>Marginal Revenue:</b> The rate at which revenue changes as more items are sold.</p>

                        <ScrollMath display math="MR(x)=R'(x)" />

                        <p><b>Cost:</b> The total expense of producing items.</p>

                        <ScrollMath display math="C(x)=\text{total production cost}" />

                        <p><b>Marginal Cost:</b> The rate at which cost changes as more items are produced.</p>

                        <ScrollMath display math="MC(x)=C'(x)" />

                        <p><b>Profit:</b> Revenue minus cost.</p>

                        <ScrollMath display math="P(x)=R(x)-C(x)" />

                        <p><b>Marginal Profit:</b> The rate at which profit changes.</p>

                        <ScrollMath display math="P'(x)=R'(x)-C'(x)" />
                    </div>

                    <div id="section5-3" className="mx-5 mt-4">
                        <h3>Maximizing Profit</h3>

                        <p>
                            To find the maximum profit, we differentiate
                            the profit function and set the derivative
                            equal to zero.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="P'(x)=0"
                        />

                        <p>
                            This gives us a possible location for maximum
                            profit. We can verify that it is a maximum
                            using the second derivative or by checking
                            the behavior of the first derivative.
                        </p>

                        <h4>Example:</h4>
                        <p>
                            A company sells a product for <InlineMath math="p(x)=100-2x" /> dollars per
                            item. Its cost is <InlineMath math="C(x)=20x+100" />.
                            Find the quantity that maximizes profit and the maximum profit.
                        </p>

                        <p>First, find the revenue function:</p>

                        <ScrollMath display math="R(x)=x(100-2x)" /><br/>
                        <ScrollMath display math="R(x)=100x-2x^2" /><br/>

                        <p>Find the profit function:</p>

                        <ScrollMath display math="P(x)=R(x)-C(x)" /><br/>
                        <ScrollMath display math="P(x)=100x-2x^2-(20x+100)" /><br/>

                        <ScrollMath display math="P(x)=80x-2x^2-100" /><br/>

                        <p>Differentiate the profit function:</p>

                        <ScrollMath display math="P'(x)=80-4x" /><br/>

                        <p>Set the derivative equal to zero:</p>

                        <ScrollMath display math="80-4x=0" /><br/>

                        <ScrollMath display math="x=20" /><br/>

                        <p>
                            Verify that this is a maximum using the second
                            derivative:
                        </p>

                        <ScrollMath display math="P''(x)=-4<0" /><br/>

                        <p>Find the maximum profit:</p>

                        <ScrollMath display math="P(20)=80(20)-2(20)^2-100" /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="P(20)=700"
                        />

                        <p>
                            The company maximizes its profit by selling
                            <b> 20 items</b>, giving a maximum profit of
                            <b> $700</b>.
                        </p>
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="apply-differential-practice-5"
                            problems={[
                                {
                                    prompt: <>A rectangle has a perimeter of 60 units. Find the dimensions that maximize its area.</>,
                                    solution: <>A square with dimensions <InlineMath math="15\\times15" />.</>
                                },
                                {
                                    prompt: <>A product sells for <InlineMath math="p(x)=80-x" /> dollars per item. Find the revenue function.</>,
                                    solution: <InlineMath math="R(x)=80x-x^2" />
                                },
                                {
                                    prompt: <>If <InlineMath math="R(x)=50x-2x^2" />, find the marginal revenue function.</>,
                                    solution: <InlineMath math="MR(x)=50-4x" />
                                },
                                {
                                    prompt: <>If <InlineMath math="R(x)=100x-3x^2" /> and <InlineMath math="C(x)=20x+50" />, find the profit function.</>,
                                    solution: <InlineMath math="P(x)=80x-3x^2-50" />
                                },
                                {
                                    prompt: <>A company's revenue is <InlineMath math="R(x)=60x-x^2" /> and its cost is <InlineMath math="C(x)=10x+100" />. Find the quantity that maximizes profit.</>,
                                    solution: <InlineMath math="x=25" />
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 6: NEWTON'S METHOD */}
                <section id="section6">
                    <h2>Newton's Method</h2>

                    <div className="mx-5 mt-4">
                        <p>
                            <b>Newton's Method</b> is a numerical method
                            used to approximate the roots of a function.
                            It repeatedly uses tangent lines to get closer
                            to a solution of <InlineMath math="f(x)=0" />.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}"
                        />

                        <p>To use Newton's Method:</p>

                        <ol>
                            <li>Choose an initial estimate, <ScrollMath math="x_0" />.</li>
                            <li>Evaluate the function and its derivative at that estimate.</li>
                            <li>Substitute into the formula to find the next estimate.</li>
                            <li>Repeat until the approximation is sufficiently accurate.</li>
                        </ol>

                        <h4>Example:</h4>
                        <p>
                            Use Newton's Method to approximate <InlineMath math="\sqrt{2}" />,
                            starting with <InlineMath math="x_0=1" />.
                        </p>

                        <p>Set the function equal to zero:</p>

                        <ScrollMath display math="f(x)=x^2-2" />

                        <p>Find the derivative:</p>

                        <ScrollMath display math="f'(x)=2x" />

                        <p>Substitute into Newton's Method:</p>

                        <ScrollMath display math="x_{n+1}=x_n-\frac{x_n^2-2}{2x_n}" />

                        <p>First approximation:</p>

                        <ScrollMath display math="x_1=1-\frac{1^2-2}{2(1)}" /><br/>

                        <ScrollMath display math="x_1=1.5" />

                        <p>Second approximation:</p>

                        <ScrollMath display math="x_2=1.5-\frac{1.5^2-2}{2(1.5)}" /><br/>

                        <ScrollMath display math="x_2\approx1.4167" />

                        <p>Third approximation:</p>

                        <ScrollMath display math="x_3\approx1.4142" /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\sqrt{2}\approx1.4142"
                        />
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="apply-differential-practice-6"
                            problems={[
                                {
                                    prompt: <>Use Newton's Method with <InlineMath math="x_0=1" /> to find the first approximation for <InlineMath math="f(x)=x^2-5" />.</>,
                                    solution: <InlineMath math="x_1=3" />
                                },
                                {
                                    prompt: <>Use Newton's Method with <InlineMath math="x_0=2" /> to find the first approximation for <InlineMath math="f(x)=x^2-3" />.</>,
                                    solution: <InlineMath math="x_1=1.75" />
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 7: ANTI-DERIVATIVES */}
                <section id="section7">
                    <h2>Anti-Derivatives (Integrals)</h2>

                    <div id="section7-1" className="mx-5 mt-4">
                        <h3>Basic Integration Rules</h3>

                        <p>
                            An <b>anti-derivative</b> is a function whose
                            derivative equals the original function.
                            Integration is the process of finding an
                            anti-derivative.
                        </p>

                        <p>
                            The integral symbol <InlineMath math="\int" />
                            represents integration.
                        </p>

                        <div className="table-responsive my-4">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Integration Rule</th>
                                        <th>Formula</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>
                                            Power Rule
                                        </td>
                                        <td>
                                            <ScrollMath math="\int x^n\,dx=\frac{x^{n+1}}{n+1}+C,\quad n\ne-1" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            Constant Rule
                                        </td>
                                        <td>
                                            <ScrollMath math="\int k\,dx=kx+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Sine Rule</td>
                                        <td>
                                            <ScrollMath math="\int\sin(x)\,dx=-\cos(x)+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Cosine Rule</td>
                                        <td>
                                            <ScrollMath math="\int\cos(x)\,dx=\sin(x)+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Secant Squared Rule</td>
                                        <td>
                                            <ScrollMath math="\int\sec^2(x)\,dx=\tan(x)+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Cosecant Squared Rule</td>
                                        <td>
                                            <ScrollMath math="\int\csc^2(x)\,dx=-\cot(x)+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Secant-Tangent Rule</td>
                                        <td>
                                            <ScrollMath math="\int\sec(x)\tan(x)\,dx=\sec(x)+C" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Remember that <InlineMath math="C" /> represents
                            the constant of integration. It is included
                            because the derivative of any constant is zero.
                        </p>

                        <h4>Example:</h4>
                        <p>Evaluate the following integral:</p>

                        <ScrollMath display math="\int(3x^2+4\cos(x)-2)\,dx" className="pt-3" />

                        <p>Separate the terms:</p>

                        <ScrollMath display math="=3\int x^2\, dx +4\int \cos(x)\, dx -\int 2\ dx," className="pt-3" />

                        <p>Apply the integration rules:</p>

                        <ScrollMath display math="=3\left(\frac{x^3}{3}\right)+4\sin(x)-2x+C" /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="x^3+4\sin(x)-2x+C"
                        />
                    </div>

                    <div id="section7-2" className="mx-5 mt-4">
                        <h3>Finding General Solutions</h3>

                        <p>
                            A <b>general solution</b> is the complete family
                            of functions that satisfy a derivative equation.
                            We find it by integrating both sides and adding
                            the constant of integration.
                        </p>

                        <h4>Example 1:</h4>
                        <p>Find the general solution:</p>

                        <ScrollMath display math="f'(x)=6x^2+4x-3" />

                        <p>Integrate both sides:</p>

                        <ScrollMath display math="f(x)=\int(6x^2+4x-3)\,dx" className="pt-3" />

                        <p>Apply the integration rules:</p>


                        <BoxedMath
                            className="scroll-math"
                            math="f(x)=2x^3+2x^2-3x+C"
                        /><br/><br/>

                        <h4>Example 2:</h4>
                        <p>Find the general solution:</p>

                        <ScrollMath display math="f'(x)=\cos(x)+2\sec^2(x)" />

                        <p>Integrate both terms:</p>

                        <ScrollMath display math="f(x)=\int\cos(x)\,dx+2\int\sec^2(x)\,dx" className="pt-3" /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="f(x)=\sin(x)+2\tan(x)+C"
                        />
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="apply-differential-practice-7"
                            problems={[
                                {
                                    prompt: <>Evaluate <InlineMath math="\int 5x^4\,dx" />.</>,
                                    solution: <InlineMath math="x^5+C" />
                                },
                                {
                                    prompt: <>Evaluate <InlineMath math="\int(3x^2+4)\,dx" />.</>,
                                    solution: <InlineMath math="x^3+4x+C" />
                                },
                                {
                                    prompt: <>Evaluate <InlineMath math="\int\sin(x)\,dx" />.</>,
                                    solution: <InlineMath math="-\cos(x)+C" />
                                },
                                {
                                    prompt: <>Evaluate <InlineMath math="\int\cos(x)\,dx" />.</>,
                                    solution: <InlineMath math="\sin(x)+C" />
                                },
                                {
                                    prompt: <>Evaluate <InlineMath math="\int(2\sec^2(x)-3\csc^2(x))\,dx" />.</>,
                                    solution: <InlineMath math="2\tan(x)+3\cot(x)+C" />
                                },
                                {
                                    prompt: <>Evaluate <InlineMath math="\int 4\sec(x)\tan(x)\,dx" />.</>,
                                    solution: <InlineMath math="4\sec(x)+C" />
                                },
                                {
                                    prompt: <>Find the general solution if <InlineMath math="f'(x)=4x^3-6x+2" />.</>,
                                    solution: <InlineMath math="f(x)=x^4-3x^2+2x+C" />
                                },
                                {
                                    prompt: <>Find the general solution if <InlineMath math="f'(x)=3\cos(x)-2\sec^2(x)" />.</>,
                                    solution: <InlineMath math="f(x)=3\sin(x)-2\tan(x)+C" />
                                }
                            ]}
                        />
                    </div>
                </section>
            </div>
        </>
    );
}