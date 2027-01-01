import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";
import { InlineMath } from "react-katex";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Area & Distance Under the Curve",
        subsections: [
            { id: "section1-1", title: "Left, Right, and Midpoint Sums" },
            { id: "section1-2", title: "Summation Notation" },
        ]
    },
    {
        id: "section2",
        title: "Evaluating Definite Integrals",
        subsections: [
            { id: "section2-1", title: "Riemann Sums" },
            { id: "section2-2", title: "Solving Riemann Sums" },
            { id: "section2-3", title: "Converting Sums into Integrals" },
        ]
    },
    {
        id: "section3",
        title: "Fundamental Theorem of Calculus",
        subsections: [
            { id: "section3-1", title: "The Fundamental Theorem" },
            { id: "section3-2", title: "Average Value of a Function" },
        ]
    },
    {
        id: "section4",
        title: "Integration by Substitution",
        subsections: [
            { id: "section4-1", title: "Additional Integration Rules" },
            { id: "section4-2", title: "The Substitution Method" },
        ]
    },
    {
        id: "section5",
        title: "Applications of Integration",
        subsections: [
            { id: "section5-1", title: "Area Under a Curve" },
            { id: "section5-2", title: "Vertical and Horizontal Layouts" },
        ]
    },
];

export default function Integrals() {
    return (
        <>
            <h1>Integrals</h1>
            <p className="text-muted">
                Integrals allow us to calculate accumulated quantities, such as
                the area under a curve. They can also be used to reverse
                differentiation.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* Section 1 */}
                <section id="section1">
                    <h2>Area & Distance Under the Curve</h2>

                    <p>
                        An integral can be used to approximate the area between
                        a function and the x-axis. One way to do this is to
                        divide the interval into smaller sections and use
                        rectangles to estimate the area.
                    </p>

                    <p>
                        Suppose we want to estimate the area under <InlineMath math="f(x)" /> from <InlineMath math="a" /> {" "} to <InlineMath math="b" />.
                        We divide the interval into <InlineMath math="n" /> equally sized rectangles.
                    </p>

                    <BoxedMath math="\Delta x=\frac{b-a}{n}" />

                    <p>
                        Here, <InlineMath math="\Delta x" /> represents the
                        width of each rectangle.
                    </p>

                    <div id="section1-1" className="mx-2">
                        <h3>Left, Right, and Midpoint Sums</h3>

                        <p>
                            The height of each rectangle depends on where we
                            evaluate the function. There are three common
                            methods:
                        </p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Method</th>
                                        <th>Area Formula</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Left Endpoint</td>
                                        <td>
                                            <ScrollMath math="L_n=\Delta x\sum_{i=1}^{n}f(x_{i-1})" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Right Endpoint</td>
                                        <td>
                                            <ScrollMath math="R_n=\Delta x\sum_{i=1}^{n}f(x_i)" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>Midpoint</td>
                                        <td>
                                            <ScrollMath math="M_n=\Delta x\sum_{i=1}^{n}f\left(\frac{x_{i-1}+x_i}{2}\right)" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            The left sum uses the left side of each rectangle,
                            the right sum uses the right side, and the midpoint
                            sum uses the center of each rectangle.
                        </p>

                        <p>
                            As the number of rectangles increases, these
                            approximations generally become more accurate.
                        </p>
                    </div>

                    <div id="section1-2" className="mx-2">
                        <h3>Summation Notation</h3>

                        <p>
                            The Greek letter sigma, <InlineMath math="\sum" />,
                            is used to represent a sum of values. Instead of
                            writing every term individually, we can use
                            summation notation.
                        </p>

                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}a_i=a_1+a_2+\cdots+a_n" />

                        <p>
                            The notation contains three important parts:
                        </p>

                        <ul>
                            <li>
                                <InlineMath math="i=1" /> is the starting value
                                of the index.
                            </li>
                            <li>
                                <InlineMath math="n" /> is the ending value.
                            </li>
                            <li>
                                <InlineMath math="a_i" /> is the expression
                                being added at each step.
                            </li>
                        </ul>

                        <p>For example:</p>

                        <ScrollMath
                            display
                            math="\sum_{i=1}^{4}i^2=1^2+2^2+3^2+4^2"
                        />

                        <BoxedMath math="=30" />

                        <h4>Important Summation Rules</h4>

                        <p>
                            In these rules, <InlineMath math="c" /> is a constant
                            that does not depend on <InlineMath math="i" />.
                        </p>

                        <p><strong>Constant rule</strong></p>
                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}c=cn" />
                        <br/><br/>

                        <p><strong>Constant multiple rule</strong></p>
                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}c\,a_i=c\sum_{i=1}^{n}a_i" />
                        <br/><br/>

                        <p><strong>Sum and difference rule</strong></p>
                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}(a_i\pm b_i)=\sum_{i=1}^{n}a_i\pm\sum_{i=1}^{n}b_i" />
                        <br/><br/>

                        <p><strong>Splitting a sum</strong> (for <InlineMath math="1\le m<n" />)</p>
                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}a_i=\sum_{i=1}^{m}a_i+\sum_{i=m+1}^{n}a_i" />
                        <br/><br/>

                        <p><strong>Sum of the first n integers</strong></p>
                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}i=\frac{n(n+1)}{2}" />
                        <br/><br/>

                        <p><strong>Sum of squares</strong></p>
                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}{6}" />
                        <br/><br/>

                        <p><strong>Sum of cubes</strong></p>
                        <ScrollMath className="boxed-math" math="\sum_{i=1}^{n}i^3=\left[\frac{n(n+1)}{2}\right]^2" />
                        <br/><br/>

                        <p>
                            Summation notation is especially useful when
                            writing Riemann sums because it allows us to
                            represent many rectangles with one expression.
                        </p>
                    </div>

                    <PracticeSection id="integrals-practice-1" problems={[
                        {
                            prompt: <>For <InlineMath math="f(x)=x+1" /> on <InlineMath math="[0,2]" />, find the left-endpoint sum using <InlineMath math="n=2" /> rectangles.</>,
                            solution: <><InlineMath math="\Delta x=1" /> and the left endpoints are 0 and 1, so <InlineMath math="L_2=f(0)+f(1)=1+2=3" />.</>
                        },
                        {
                            prompt: <>For <InlineMath math="f(x)=x^2" /> on <InlineMath math="[0,2]" />, find the midpoint sum using <InlineMath math="n=2" /> rectangles.</>,
                            solution: <><InlineMath math="\Delta x=1" /> and the midpoints are <InlineMath math="\displaystyle \frac12,\frac32" />. Thus <InlineMath math="\displaystyle M_2=\frac14+\frac94=\frac52" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\sum_{i=1}^{4}3i" />.</>,
                            solution: <><InlineMath math="3+6+9+12=30" />.</>
                        },
                        {
                            prompt: <>If an interval <InlineMath math="[a,b]" /> is divided into <InlineMath math="n" /> equal parts, write <InlineMath math="\Delta x" />.</>,
                            solution: <><InlineMath math="\Delta x=\frac{b-a}{n}" />.</>
                        },
                    ]} />
                </section>

                {/* Section 2 */}
                <section id="section2">
                    <h2>Evaluating Definite Integrals</h2>

                    <p>
                        A Riemann sum adds the areas of rectangles to
                        approximate the area under a curve. By taking the limit
                        as the number of rectangles approaches infinity, we
                        obtain the exact signed area.
                    </p>

                    <div id="section2-1" className="mx-2">
                        <h3>Riemann Sums</h3>

                        <p>
                            A general right-endpoint Riemann sum can be written
                            as:
                        </p>

                        <ScrollMath className="boxed-math" math="R_n=\sum_{i=1}^{n}f(a+i\Delta x)\Delta x" />
                        <p>or</p>
                        <ScrollMath className="boxed-math" math="R_n=\sum_{i=1}^{n}f(x_i)\Delta x \rightarrow x_i = a + i \Delta x" /><br/><br/>

                        <p>Where:</p>

                        <ul>
                            <li>
                                <InlineMath math="a" /> is the starting point
                                of the interval.
                            </li>
                            <li>
                                <InlineMath math="\Delta x" /> is the width of
                                each rectangle.
                            </li>
                            <li>
                                <InlineMath math="i" /> identifies the current
                                rectangle.
                            </li>
                            <li>
                                <InlineMath math="f(a+i\Delta x)" /> gives the
                                height of the rectangle.
                            </li>
                        </ul>
                    </div>

                    <div id="section2-2" className="mx-2">
                        <h3>Solving Riemann Sums</h3>

                        <p>
                            Consider the function <InlineMath math="f(x)=x^2" /> on 
                            the interval <InlineMath math="[0,2]" /> using four rectangles
                            and right endpoints.
                        </p>

                        <p>First, calculate the width:</p>

                        <ScrollMath
                            display
                            math="\Delta x=\frac{2-0}{4}=\frac12"
                        />

                        <p>
                            Next, find the right endpoints by adding <InlineMath math="\Delta x" /> to
                            the starting point for each rectangle:
                        </p>

                        <ScrollMath
                            display
                            math="x_1=0 + (1)\frac12,\quad x_2=0+(2)\frac12,\quad x_3=\frac32,\quad x_4=2"
                        /><br/>

                        <div className="alert alert-light border mt-3 d-inline-block mw-100 overflow-auto">
                            <ScrollMath
                                display
                                math="x_i = a + i \Delta x"
                            />
                        </div>

                        <p>
                            Substitute these values into the Riemann sum:
                        </p>

                        <ScrollMath
                            display
                            math="R_4=\sum_{i=1}^{4}f(x_i)\Delta x"
                        />

                        <ScrollMath
                            display
                            math="=\left[\left(\frac12\right)^2+1^2+\left(\frac32\right)^2+2^2\right]\left(\frac12\right)"
                        /><br/>

                        <ScrollMath className="boxed-math" math="R_4=\frac{15}{4}=3.75" />

                        <p>
                            Therefore, the approximate area under the curve
                            using four right-endpoint rectangles is <InlineMath math="3.75" /> square units.
                        </p>
                    </div>

                    <div id="section2-3" className="mx-2">
                        <h3>Converting Sums into Integrals</h3>

                        <p>
                            A definite integral is the limit of a Riemann sum
                            as the number of rectangles approaches infinity.
                        </p>

                        <ScrollMath className="boxed-math" math="\int_a^b f(x)\,dx=\lim_{n\to\infty}\sum_{i=1}^{n}f(x_i)\Delta x" />

                        <p>
                            This gives us a way to convert a summation into an
                            integral. For example:
                        </p>

                        <ScrollMath
                            display
                            math="\lim_{n\to\infty}\sum_{i=1}^{n}\left(1+\frac{i}{n}\right)^2\frac1n"
                        />

                        <p>
                            Identify the interval and function. Here{" "}
                            <InlineMath math="\displaystyle \Delta x=\frac1n" /> and{" "}
                            <InlineMath math="\displaystyle x_i=1+\frac{i}{n}" />, so{" "}
                            <InlineMath math="a=1" />, the interval is{" "}
                            <InlineMath math="[1,2]" />, and the function is{" "}
                            <InlineMath math="f(x)=x^2" />.
                        </p>

                        <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                            <ScrollMath
                                display
                                math="\begin{aligned} &x_i=a+i\,\Delta x=1+\frac{i}{n} \implies a=1 \\ &\Delta x=\frac{b-a}{n}=\frac1n \implies b=2 \end{aligned}"
                            />
                        </div>

                        <p>So the limit of the sum can be written as an integral:</p>

                        <ScrollMath
                            display
                            math="\lim_{n\to\infty}\sum_{i=1}^{n}\left(1+\frac{i}{n}\right)^2\frac1n=\int_1^2 x^2\,dx"
                        />

                        <p>
                            To find its value, expand the square and split
                            the sum:
                        </p>

                        <ScrollMath
                            display
                            math="\sum_{i=1}^{n}\left(1+\frac{i}{n}\right)^2\frac1n=\frac1n\sum_{i=1}^{n}1+\frac{2}{n^2}\sum_{i=1}^{n}i+\frac{1}{n^3}\sum_{i=1}^{n}i^2"
                        />

                        <p>Apply the summation formulas:</p>

                        <ScrollMath
                            display
                            math="\sum_{i=1}^{n}1=n, \quad \sum_{i=1}^{n}i=\frac{n(n+1)}{2}, \quad \sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}{6}"
                        />

                        <p>Substitute and simplify:</p>

                        <ScrollMath
                            display
                            math="1+\frac{n+1}{n}+\frac{(n+1)(2n+1)}{6n^2}"
                        />

                        <p>
                            Finally, take the limit as{" "}
                            <InlineMath math="n\to\infty" />:
                        </p>

                        <div className="alert alert-light border mt-3 d-inline-block mw-100 overflow-auto">
                            <ScrollMath display math="\lim_{n\to\infty}{1} + \lim_{n\to\infty}{\frac{n+1}{n}} + \lim_{n\to\infty}{\frac{(n+1)(2n+1)}{6n^2}}" />
                        </div><br/>


                        <ScrollMath className="boxed-math" math="\int_1^2 x^2\,dx = 1+1+\frac13 = \frac73" />
                    </div>

                    <PracticeSection id="integrals-practice-2" problems={[
                        {
                            prompt: <>Convert <InlineMath math="\displaystyle\lim_{n\to\infty}\sum_{i=1}^n\left(2+\frac{3i}{n}\right)^2\frac3n" /> into a definite integral.</>,
                            solution: <>Here <InlineMath math="a=2" /> and <InlineMath math="\Delta x=\frac3n" />, so the interval is <InlineMath math="[2,5]" />. The integral is <InlineMath math="\int_2^5x^2\,dx" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int_0^3 2x\,dx" />.</>,
                            solution: <>
                                <InlineMath math="\Delta x=\frac3n" /> and <InlineMath math="x_i=\frac{3i}{n}" />, so:<br/>
                                <ScrollMath
                                    display
                                    math="\begin{aligned} \int_0^3 2x\,dx &= \lim_{n\to\infty}\sum_{i=1}^{n}2\left(\frac{3i}{n}\right)\frac3n \\ &= \lim_{n\to\infty}\frac{18}{n^2}\sum_{i=1}^{n}i \\ &= \lim_{n\to\infty}\frac{18}{n^2}\cdot\frac{n(n+1)}{2} \\ &= \lim_{n\to\infty}9\left(1+\frac1n\right)=9 \end{aligned}"
                                />
                            </>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int_1^2 (3x^2+1)\,dx" />.</>,
                            solution: <>
                                <InlineMath math="\Delta x=\frac1n" /> and <InlineMath math="x_i=1+\frac{i}{n}" />, so:<br/>
                                <ScrollMath
                                    display
                                    math="\begin{aligned} \int_1^2 (3x^2+1)\,dx &= \lim_{n\to\infty}\sum_{i=1}^{n}\left[3\left(1+\frac{i}{n}\right)^2+1\right]\frac1n \\ &= \lim_{n\to\infty}\sum_{i=1}^{n}\left(4+\frac{6i}{n}+\frac{3i^2}{n^2}\right)\frac1n \\ &= \lim_{n\to\infty}\left[4+\frac{3(n+1)}{n}+\frac{(n+1)(2n+1)}{2n^2}\right] \\ &= 4+3+1=8 \end{aligned}"
                                />
                            </>
                        },
                        {
                            prompt: <>Express <InlineMath math="\displaystyle\lim_{n\to\infty}\sum_{i=1}^n f(x_i)\Delta x" /> using integral notation over <InlineMath math="[a,b]" />.</>,
                            solution: <><InlineMath math="\int_a^b f(x)\,dx" />.</>
                        },
                    ]} />
                </section>

                {/* Section 3 */}
                <section id="section3">
                    <h2>Fundamental Theorem of Calculus</h2>

                    <p>
                        The Fundamental Theorem of Calculus (FTC) connects
                        differentiation and integration. It tells us that
                        integration and differentiation are inverse
                        operations.
                    </p>

                    <div id="section3-1" className="mx-2">
                        <h3>The Fundamental Theorem</h3>

                        <p>
                            The FTC has two important parts.
                        </p>

                        <p>
                            <b>Part 1:</b> If a function is continuous, the
                            derivative of its accumulated area gives us the
                            original function.
                        </p>

                        <BoxedMath className="pt-2" math="\frac{d}{dx}\int_a^x f(t)\,dt=f(x)" />

                        <p>
                            <b>Part 2:</b> A definite integral can be evaluated
                            using an antiderivative. If <InlineMath math="F'(x)=f(x)" />, then:
                        </p>

                        <BoxedMath className="pt-2" math="\int_a^b f(x)\,dx=F(b)-F(a)" />

                        <p>
                            This means we only need to find an antiderivative
                            and evaluate it at the two endpoints.
                        </p>

                        <p>For example:</p>

                        <ScrollMath
                            display
                            math="\int_1^3 2x\,dx"
                        />

                        <p>Find the antiderivative:</p>

                        <ScrollMath
                            display
                            math="F(x)=x^2"
                        />

                        <p>Evaluate at the endpoints:</p>

                        <ScrollMath
                            display
                            math="F(3)-F(1)=3^2-1^2"
                        /><br/>

                        <BoxedMath className="pt-2" math="\int_1^3 2x\,dx=8" />
                    </div>

                    <div id="section3-2" className="mx-2">
                        <h3>Average Value of a Function</h3>

                        <p>
                            The average value of a function over a closed
                            interval is the average height of the function
                            across that interval.
                        </p>

                        <ScrollMath className="boxed-math pt-2" math="f_{\text{avg}}=\frac{1}{b-a}\int_a^b f(x)\,dx" />

                        <p>
                            To calculate the average value, integrate the
                            function over the interval and divide by the
                            interval's length.
                        </p>

                        <p>For example, find the average value of</p>

                        <ScrollMath
                            display
                            math="f(x)=x^2"
                        />

                        <p>on the interval <InlineMath math="[0,3]" />.</p>

                        <p>Substitute into the average value formula:</p>

                        <ScrollMath
                            display
                            math="f_{\text{avg}}=\frac{1}{3-0}\int_0^3 x^2\,dx"
                        />

                        <ScrollMath
                            display
                            math="=\frac13\left[\frac{x^3}{3}\right]_0^3 \rightarrow"
                        />

                        <BoxedMath math="f_{\text{avg}}=3" />
                    </div>

                    <PracticeSection id="integrals-practice-3" problems={[
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int_1^3 4x^3\,dx" /> using the Fundamental Theorem of Calculus.</>,
                            solution: <><ScrollMath display math="[x^4]_1^3=81-1=80" />.</>
                        },
                        {
                            prompt: <>Find the derivative of <InlineMath math="F(x)=\displaystyle\int_2^x (t^2+1)\,dt" />.</>,
                            solution: <>
                                Start with the definition of the derivative. The integrals
                                from 2 to <InlineMath math="x" /> cancel, leaving:<br/>
                                <ScrollMath
                                    display
                                    math="F'(x)=\lim_{h\to0}\frac{F(x+h)-F(x)}{h}=\lim_{h\to0}\frac1h\int_x^{x+h}(t^2+1)\,dt"
                                /><br/>
                                Since <InlineMath math="t^2+1" /> is continuous, the Mean Value
                                Theorem for Integrals gives a number <InlineMath math="c" /> between{" "}
                                <InlineMath math="x" /> and <InlineMath math="x+h" /> such that:
                                <ScrollMath
                                    display
                                    math="\int_x^{x+h}(t^2+1)\,dt=(c^2+1)h"
                                /><br/>
                                As <InlineMath math="h\to0" />, <InlineMath math="c\to x" />, so:<br/>
                                <ScrollMath
                                    display
                                    math="F'(x)=\lim_{h\to0}(c^2+1)=x^2+1"
                                />
                            </>
                        },
                        {
                            prompt: <>Find the average value of <InlineMath math="f(x)=3x" /> on <InlineMath math="[0,2]" />.</>,
                            solution: <><ScrollMath display  math="f_{\text{avg}}=\frac12\int_0^2 3x\,dx=\frac12(6)=3" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int_0^2 (x^2+2)\,dx" />.</>,
                            solution: <><ScrollMath display  math="[\frac{x^3}{3}+2x]_0^2=\frac83+4=\frac{20}{3}" />.</>
                        },
                    ]} />
                </section>

                {/* Section 4 */}
                <section id="section4">
                    <h2>Integration by Substitution</h2>

                    <p>
                        Integration by substitution is a technique used to
                        simplify integrals. It is the reverse of the chain
                        rule and is useful when an integral contains a
                        function and its derivative.
                    </p>

                    <div id="section4-1" className="mx-2">
                        <h3>Additional Integration Rules</h3>

                        <p>
                            Two additional integration rules are important
                            when working with substitution.
                        </p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Integral</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>
                                            <InlineMath math="\displaystyle \frac1x" />
                                        </td>
                                        <td>
                                            <ScrollMath math="\displaystyle \int\frac1x\,dx=\ln|x|+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <InlineMath math="e^x" />
                                        </td>
                                        <td>
                                            <ScrollMath math="\int e^x\,dx=e^x+C" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Remember that the integral of <InlineMath math="\displaystyle \frac1x" /> requires the
                            absolute value inside the natural logarithm.
                        </p>
                    </div>

                    <div id="section4-2" className="mx-2">
                        <h3>The Substitution Method</h3>

                        <p>
                            The substitution method replaces part of an
                            integral with a new variable, usually <InlineMath math="u" />. The general steps are:
                        </p>

                        <ol>
                            <li>
                                Choose an expression inside the integral and
                                set it equal to <InlineMath math="u" />.
                            </li>
                            <li>
                                Differentiate the expression to find <InlineMath math="du" />.
                            </li>
                            <li>
                                Replace the original expression and its
                                differential with <InlineMath math="u" /> and <InlineMath math="du" />.
                            </li>
                            <li>
                                Integrate with respect to <InlineMath math="u" /> and
                                substitute the original expression back in.
                            </li>
                        </ol>

                        <p>
                            Consider the following example:
                        </p>

                        <ScrollMath
                            display
                            className="pt-3"
                            math="\int 2x(x^2+1)^3\,dx"
                        />

                        <p>
                            <b>Step 1:</b> Let the inside expression be <InlineMath math="u" />.
                        </p>

                        <ScrollMath
                            display
                            math="u=x^2+1"
                        />

                        <p>
                            <b>Step 2:</b> Differentiate to find <InlineMath math="du" />.
                        </p>

                        <ScrollMath
                            display
                            math="du=2x\,dx"
                        />

                        <p>
                            <b>Step 3:</b> Substitute <InlineMath math="u" /> and <InlineMath math="du" /> into the integral.
                        </p>

                        <ScrollMath
                            display
                            className="pt-3"
                            math="\int u^3\,du"
                        />

                        <p>
                            <b>Step 4:</b> Integrate using the power rule.
                        </p>

                        <ScrollMath
                            display
                            math="\frac{u^4}{4}+C"
                        />

                        <p>
                            Finally, substitute the original expression back
                            in for <InlineMath math="u" />.
                        </p>

                        <ScrollMath className="boxed-math pt-3" math="\frac{(x^2+1)^4}{4}+C" />
                    </div>

                    <PracticeSection id="integrals-practice-4" problems={[
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int 4x(x^2+3)^5\,dx" /> using substitution.</>,
                            solution: <>Let <InlineMath math="u=x^2+3" />, so <InlineMath math="du=2x\,dx" />. Then the integral is <ScrollMath display math="2\int u^5du=\frac{(x^2+3)^6}{3}+C" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int 3x^2\cos(x^3)\,dx" />.</>,
                            solution: <>Let <InlineMath math="u=x^3" />, so <InlineMath math="du=3x^2\,dx" />. The result is <InlineMath math="\sin(x^3)+C" />.</>
                        },
                        {
                            prompt: <>Evaluate <ScrollMath display math="\displaystyle\int\frac{2x}{x^2+5}\,dx" />.</>,
                            solution: <>Let <InlineMath math="u=x^2+5" />. The result is <InlineMath math="\ln|x^2+5|+C" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int e^{2x+1}\,dx" />.</>,
                            solution: <><ScrollMath display math="\frac12e^{2x+1}+C" />.</>
                        },
                    ]} />
                </section>

                {/* Section 5 */}
                <section id="section5">
                    <h2>Applications of Integration</h2>

                    <p>
                        Definite integrals can be used to calculate areas between curves.
                        Depending on how the region is bounded, we can integrate using
                        either vertical or horizontal slices.
                    </p>

                    <div id="section5-1" className="mx-2">
                        <h3>Area Under a Curve</h3>

                        <p>
                            The area between a function and the x-axis over an interval
                            can be calculated using a definite integral.
                        </p>

                        <BoxedMath className="pt-2" math="A=\int_a^b f(x)\,dx" />

                        <p>
                            This formula assumes that the function is above the x-axis.
                            If the function is below the x-axis, the integral is negative,
                            so we use the absolute value to calculate geometric area.
                        </p>

                        <BoxedMath className="pt-2" math="A=\int_a^b |f(x)|\,dx" />

                        <p>For example, find the area under <InlineMath math="f(x)=x^2" /> from 0 to 2:</p>

                        <ScrollMath display math="A=\int_0^2 x^2\,dx" />
                        <ScrollMath display math="=\left[\frac{x^3}{3}\right]_0^2 \rightarrow" />
                        <BoxedMath math="\displaystyle A=\frac83" />
                    </div>

                    <div id="section5-2" className="mx-2">
                        <h3>Vertical and Horizontal Layouts</h3>

                        <p>
                            When finding the area between two curves, we can choose to
                            integrate vertically or horizontally. The choice depends on
                            how the region is most naturally described.
                        </p>

                        <div className="mt-3">
                            <h4>Vertical Slices (Integrating with Respect to x)</h4>

                            <p>
                                Vertical slices run from the lower curve to the upper curve.
                                The area is calculated by subtracting the bottom function
                                from the top function.
                            </p>

                            <BoxedMath className="pt-2" math="A=\int_a^b [f(x)-g(x)]\,dx" />

                            <ul>
                                <li><InlineMath math="f(x)" /> is the upper function.</li>
                                <li><InlineMath math="g(x)" /> is the lower function.</li>
                                <li><InlineMath math="a,b" /> are the left and right boundaries.</li>
                            </ul>
                        </div>

                        <div className="mt-4">
                            <h4>Horizontal Slices (Integrating with Respect to y)</h4>

                            <p>
                                Horizontal slices run from the left curve to the right
                                curve. The area is calculated by subtracting the left
                                function from the right function.
                            </p>

                            <BoxedMath className="pt-2" math="A=\int_c^d [f(y)-g(y)]\,dy" />

                            <ul>
                                <li><InlineMath math="f(y)" /> is the right function.</li>
                                <li><InlineMath math="g(y)" /> is the left function.</li>
                                <li><InlineMath math="c,d" /> are the lower and upper boundaries.</li>
                            </ul>
                        </div>

                        <p className="mt-3">
                            <b>Example:</b> Find the area enclosed by <InlineMath math="y=x" /> and <InlineMath math="y=x^2" />.
                        </p>

                        <p>
                            First, find where the curves intersect:
                        </p>

                        <ScrollMath display math="x=x^2 \implies x(x-1)=0" /><br/>
                        <BoxedMath math="x=0,\quad x=1" />

                        <p>
                            Using vertical slices, <InlineMath math="y=x" /> is above <InlineMath math="y=x^2" /> on this interval.
                        </p>

                        <ScrollMath display math="A=\int_0^1 (x-x^2)\,dx" />
                        <ScrollMath display math="=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1 \rightarrow" />

                        <BoxedMath math="\displaystyle A=\frac16" />
                    </div>

                    <PracticeSection id="integrals-practice-5" problems={[
                        {
                            prompt: <>Find the area under <InlineMath math="y=3x" /> from <InlineMath math="x=0" /> to <InlineMath math="x=2" />.</>,
                            solution: <><ScrollMath display math="A=\int_0^2 3x\,dx=[\frac{3x^2}{2}]_0^2=6" /> square units.</>
                        },
                        {
                            prompt: <>Find the area enclosed by <InlineMath math="y=2x" /> and <InlineMath math="y=x^2" /> on <InlineMath math="[0,2]" />.</>,
                            solution: <><ScrollMath display math="A=\int_0^2(2x-x^2)\,dx=\frac43" /> square units.</>
                        },
                        {
                            prompt: <>When using vertical slices, which function is subtracted: the upper or lower function?</>,
                            solution: <>Subtract the lower function from the upper function: <InlineMath math="A=\int_a^b(\text{upper}-\text{lower})\,dx" />.</>
                        },
                        {
                            prompt: <>When using horizontal slices, how is the integrand formed?</>,
                            solution: <>Subtract the left function from the right function: <InlineMath math="A=\int_c^d(\text{right}-\text{left})\,dy" />.</>
                        },
                    ]} />
                </section>
            </div>
        </>
    );
}