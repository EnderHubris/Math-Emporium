import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";
import { Coordinates, Mafs, Plot, Line } from "mafs";
import { InlineMath } from "react-katex";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Inverse Functions",
        subsections: [
            { id: "section1-1", title: "One-to-One Functions" },
            { id: "section1-2", title: "Finding Inverse Functions" },
        ]
    },
    {
        id: "section2",
        title: "Natural Logs",
        subsections: [
            { id: "section2-1", title: "Logarithm Properties" },
            { id: "section2-2", title: "Derivatives and Integrals" },
            { id: "section2-3", title: "Limits Involving Natural Logs" },
        ]
    },
    {
        id: "section3",
        title: "Natural Exponentials",
        subsections: [
            { id: "section3-1", title: "Derivative Rules" },
            { id: "section3-2", title: "Integral Rules" },
        ]
    },
    {
        id: "section4",
        title: "General Logs & Exponentials (Bases other than e)",
        subsections: [
            { id: "section4-1", title: "Exponential Functions" },
            { id: "section4-2", title: "Logarithmic Functions" },
        ]
    },
    {
        id: "section5",
        title: "Inverse Trig",
        subsections: [
            { id: "section5-1", title: "Derivative Rules" },
            { id: "section5-2", title: "Integral Rules" },
        ]
    },
    {
        id: "section6",
        title: "L'Hopital's Rule",
        subsections: [
            { id: "section6-1", title: "Indeterminate Forms" },
            { id: "section6-2", title: "Indeterminate Power Forms" },
        ]
    },
];

export default function InverseFunctions() {
    return (
        <>
            <h1>Inverse Functions: Exponential, Logarithmic, and Inverse Trigonometric Functions</h1>

            <p className="text-muted">
                Explore inverse functions and their applications, including
                logarithmic and exponential derivatives, inverse trigonometric
                functions, and techniques for evaluating limits.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* Section 1 */}
                <section id="section1">
                    <h2>Inverse Functions</h2>

                    <p>
                        An inverse function reverses the operation of an original
                        function. If a function takes an input and produces an
                        output, its inverse takes that output and returns the
                        original input.
                    </p>

                    <BoxedMath math="f^{-1}(f(x))=x" />

                    <div id="section1-1" className="mx-2">
                        <h3>One-to-One Functions</h3>

                        <p>
                            A function is called <strong>one-to-one</strong> if
                            every output corresponds to exactly one input. In
                            other words, two different inputs cannot produce
                            the same output.
                        </p>

                        <p>
                            A function is one-to-one if it passes the horizontal
                            line test: every horizontal line must intersect its
                            graph at most once.
                        </p>

                        <div className="row g-3 my-3">
                            <div className="col-md-6">
                                <div className="border rounded p-3 h-100">
                                    <h5>One-to-One</h5>
                                    <p>
                                        A horizontal line intersects the graph
                                        at most once.
                                    </p>
                                    <Mafs viewBox={{ x: [-3, 3], y: [-3, 3] }} pan={false}>
                                        <Coordinates.Cartesian />
                                        <Plot.OfX y={(x) => x} color="#198754" />
                                        <Line.PointSlope
                                            point={[0, 1]}
                                            slope={0}
                                            color="#dc3545"
                                        />
                                    </Mafs>
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="border rounded p-3 h-100">
                                    <h5>Not One-to-One</h5>
                                    <p>
                                        A horizontal line intersects the graph
                                        more than once.
                                    </p>
                                    <Mafs viewBox={{ x: [-3, 3], y: [-1, 4] }} pan={false}>
                                        <Coordinates.Cartesian />
                                        <Plot.OfX y={(x) => x * x} color="#198754" />
                                        <Line.PointSlope
                                            point={[0, 2]}
                                            slope={0}
                                            color="#dc3545"
                                        />
                                    </Mafs>
                                </div>
                            </div>
                        </div>

                        <p>
                            One-to-one functions are important because their
                            inverses are also functions. If a function is not
                            one-to-one, its inverse will not be a function
                            unless the domain is restricted.
                        </p>
                    </div>

                    <div id="section1-2" className="mx-2">
                        <h3>Finding Inverse Functions</h3>

                        <p>To find the inverse of a function:</p>

                        <ol>
                            <li>Replace <InlineMath math="f(x)" /> with <InlineMath math="y" />.</li>
                            <li>Switch <InlineMath math="x" /> and <InlineMath math="y" />.</li>
                            <li>Solve for <InlineMath math="y" />.</li>
                            <li>Replace <InlineMath math="y" /> with <InlineMath math="f^{-1}(x)" />.</li>
                        </ol>

                        <p>For example, find the inverse of:</p>

                        <ScrollMath display math="f(x)=3x+5" />

                        <p>Switch the variables:</p>

                        <ScrollMath display math="x=3y+5" />

                        <p>Solve for <InlineMath math="y" />:</p>

                        <ScrollMath display math="x-5=3y \rightarrow" />

                        <BoxedMath math="f^{-1}(x)=\frac{x-5}{3}" />
                    </div>

                    <PracticeSection id="inverse-functions-practice-1" problems={[
                        {
                            prompt: <>Is <InlineMath math="f(x)=x^2" /> one-to-one on all real numbers? Explain.</>,
                            solution: <>No. For example, <InlineMath math="f(2)=f(-2)=4" />, so different inputs give the same output.</>
                        },
                        {
                            prompt: <>Find the inverse of <InlineMath math="f(x)=4x-7" />.</>,
                            solution: <>Switch the variables and solve: <InlineMath math="x=4y-7" />, so <ScrollMath display math="f^{-1}(x)=\frac{x+7}{4}" />.</>
                        },
                        {
                            prompt: <>Find the inverse of <ScrollMath display math="f(x)=\frac{x-3}{2}" />.</>,
                            solution: <><ScrollMath display math="x=\frac{y-3}{2}" /> gives <InlineMath math="2x=y-3" />, so <InlineMath math="f^{-1}(x)=2x+3" />.</>
                        },
                        {
                            prompt: <>Does <InlineMath math="f(x)=x^3" /> pass the horizontal line test?</>,
                            solution: <>Yes. Every horizontal line intersects the graph at most once, so the function is one-to-one.</>
                        },
                    ]} />
                </section>

                {/* Section 2 */}
                <section id="section2">
                    <h2>Natural Logs</h2>

                    <p>
                        The natural logarithm is the logarithm with base <InlineMath math="e" />,
                        where <InlineMath math="e\approx2.71828" />. It is written
                        as <InlineMath math="\ln(x)" /> and is the inverse
                        of the natural exponential function.
                    </p>

                    <BoxedMath math="y=\ln(x)\iff e^y=x" />

                    <p>
                        The natural logarithm is only defined for positive
                        inputs: <InlineMath math="x>0" />.
                    </p>

                    <div id="section2-1" className="mx-2">
                        <h3>Logarithm Properties</h3>

                        <p>There are several useful properties of logarithms:</p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Property</th>
                                        <th>Formula</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Product Rule</td>
                                        <td><ScrollMath math="\ln(ab)=\ln(a)+\ln(b)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Quotient Rule</td>
                                        <td><ScrollMath math="\ln\left(\frac{a}{b}\right)=\ln(a)-\ln(b)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Power Rule</td>
                                        <td><ScrollMath math="\ln(a^r)=r\ln(a)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Inverse Property</td>
                                        <td><ScrollMath math="\ln(e^x)=x" /></td>
                                    </tr>
                                    <tr>
                                        <td>Exponential Property</td>
                                        <td><ScrollMath math="e^{\ln(x)}=x" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>For example:</p>

                        <ul>
                            <li><ScrollMath display math="\ln(4)+\ln(5)=\ln(20)" /></li>
                            <li><ScrollMath display math="3\ln(x)=\ln(x^3)" /></li>
                        </ul>
                    </div>

                    <div id="section2-2" className="mx-2">
                        <h3>Derivatives and Integrals</h3>

                        <p>The derivative rules for natural logarithms are:</p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Derivative</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><InlineMath math="\ln|x|" /></td>
                                        <td><ScrollMath math="\frac{d}{dx}\ln|x|=\frac1x" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="e^x" /></td>
                                        <td><ScrollMath math="\frac{d}{dx}e^x=e^x" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="\ln|u|" /></td>
                                        <td><ScrollMath math="\frac{d}{dx}\ln|u|=\frac{u'}{u}" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            When differentiating a logarithm containing another
                            function, use the chain rule.
                        </p>

                        <p>For example:</p>

                        <ul>
                            <li><ScrollMath display math="f(x)=\ln(3x^2+4)" /></li>
                            <li><ScrollMath display math="f'(x)=\frac{6x}{3x^2+4}" /></li>
                        </ul>

                        <p>The corresponding integration rules are:</p>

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
                                        <td><InlineMath math="e^x" /></td>
                                        <td><ScrollMath math="\int e^x\,dx=e^x+C" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="\frac1x" /></td>
                                        <td><ScrollMath math="\int\frac1x\,dx=\ln|x|+C" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="e^{kx}" /></td>
                                        <td><ScrollMath math="\int e^{kx}\,dx=\frac1k e^{kx}+C" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            In the last rule, <InlineMath math="k" /> is a
                            nonzero constant.
                        </p>
                    </div>

                    <div id="section2-3" className="mx-2">
                        <h3>Limits Involving Natural Logs</h3>

                        <p>
                            Logarithms are often used when evaluating limits
                            involving exponential growth, logarithmic growth,
                            or expressions that approach zero or infinity.
                        </p>

                        <p>Some useful limits include:</p>

                        <BoxedMath math="\lim_{x\to\infty}\frac{\ln(x)}{x}=0" /><br/><br/>
                        <BoxedMath math="\lim_{x\to0^+}x\ln(x)=0" />

                        <p>
                            We can also use the inverse relationship between
                            logarithms and exponentials to evaluate limits
                            directly.
                        </p>

                        <p>For example:</p>

                        <ScrollMath display math="\lim_{x\to\infty}\ln\left(1+\frac1x\right)" />

                        <p>
                            Since the expression inside the logarithm
                            approaches 1:
                        </p>

                        <BoxedMath math="\ln(1)=0" />
                    </div>

                    <PracticeSection id="inverse-functions-practice-2" problems={[
                        {
                            prompt: <>Expand <InlineMath math="\ln(3x^2)" /> using logarithm properties.</>,
                            solution: <><InlineMath math="\ln(3)+2\ln|x|" />.</>
                        },
                        {
                            prompt: <>Combine <InlineMath math="2\ln(a)-\ln(b)" /> into one logarithm.</>,
                            solution: <><ScrollMath display math="\ln\left(\frac{a^2}{b}\right)" />.</>
                        },
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=\ln(5x^2+1)" />.</>,
                            solution: <><ScrollMath display math="f'(x)=\frac{10x}{5x^2+1}" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int_1^e\frac1x\,dx" />.</>,
                            solution: <><ScrollMath display math="[\ln|x|]_1^e=1-0=1" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\lim_{x\to\infty}\frac{\ln x}{x}" />.</>,
                            solution: <>The limit is <InlineMath math="0" />.</>
                        },
                    ]} />
                </section>

                {/* Section 3 */}
                <section id="section3">
                    <h2>Natural Exponentials</h2>

                    <p>
                        The natural exponential function has base
                        <InlineMath math="e" /> and is written as
                        <InlineMath math="e^x" />. It is the inverse of the
                        natural logarithm and appears frequently in growth
                        and decay models.
                    </p>

                    <div id="section3-1" className="mx-2">
                        <h3>Derivative Rules</h3>

                        <p>
                            The derivative of the natural exponential function
                            is itself. When the exponent contains another
                            function, we apply the chain rule.
                        </p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Derivative</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><InlineMath math="e^x" /></td>
                                        <td><ScrollMath math="\frac{d}{dx}e^x=e^x" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="e^u" /></td>
                                        <td><ScrollMath math="\frac{d}{dx}e^u=e^u u'" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>For example:</p>

                        <ul>
                            <li><ScrollMath display math="f(x)=e^{x^2+3x}" /></li>
                            <li><ScrollMath display math="f'(x)=e^{x^2+3x}(2x+3)" /></li>
                        </ul>

                        <p>
                            The exponential function stays the same, while
                            the derivative of the exponent is multiplied by it.
                        </p>
                    </div>

                    <div id="section3-2" className="mx-2">
                        <h3>Integral Rules</h3>

                        <p>
                            The integral of an exponential function with base
                            <InlineMath math="e" /> is also itself.
                        </p>

                        <BoxedMath math="\int e^x\,dx=e^x+C" />

                        <p>
                            For an exponential function with an inner
                            expression, we use substitution when the derivative
                            of the exponent is present.
                        </p>

                        <p>For example:</p>

                        <ScrollMath display math="\int 2xe^{x^2}\,dx" />

                        <p>Let:</p>

                        <ScrollMath display math="u=x^2 \quad" />
                        <ScrollMath display math="du=2x\,dx" />

                        <p>Substitute:</p>

                        <ScrollMath display className="pt-3" math="\int e^u\,du \rightarrow" />

                        <BoxedMath className="pt-3" math="e^{x^2}+C" />
                    </div>

                    <PracticeSection id="inverse-functions-practice-3" problems={[
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=e^{3x}" />.</>,
                            solution: <><InlineMath math="f'(x)=3e^{3x}" />.</>
                        },
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=e^{x^2-4x}" />.</>,
                            solution: <><InlineMath math="f'(x)=e^{x^2-4x}(2x-4)" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int e^{5x}\,dx" />.</>,
                            solution: <><InlineMath math="\frac15e^{5x}+C" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int 2xe^{x^2}\,dx" />.</>,
                            solution: <>Let <InlineMath math="u=x^2" />, so <InlineMath math="du=2x\,dx" />. The result is <InlineMath math="e^{x^2}+C" />.</>
                        },
                    ]} />
                </section>

                {/* Section 4 */}
                <section id="section4">
                    <h2>General Logs & Exponentials (Bases other than e)</h2>

                    <p>
                        Exponential and logarithmic functions can use bases
                        other than <InlineMath math="e" />. The same rules
                        apply, with an additional factor of <InlineMath math="\ln(a)" /> appearing
                        in their derivatives and integrals.
                    </p>

                    <div id="section4-1" className="mx-2">
                        <h3>Exponential Functions</h3>

                        <p>
                            An exponential function has the general form <InlineMath math="f(x)=a^x" />,
                            where <InlineMath math="a>0" /> and <InlineMath math="a\ne1" />.
                        </p>

                        <p>The derivative rules are:</p>

                        <BoxedMath math="\frac{d}{dx}a^x=a^x\ln(a)" /><br/><br/>
                        <BoxedMath math="\frac{d}{dx}a^u=a^u\ln(a)u'" />

                        <p>For example:</p>

                        <ul>
                            <li><ScrollMath display math="f(x)=5^{x^2}" /></li>
                            <li><ScrollMath display math="f'(x)=5^{x^2}\ln(5)(2x)" /></li>
                        </ul>

                        <p>The corresponding integral rule is:</p>

                        <BoxedMath className="pt-2" math="\displaystyle \int a^x\,dx=\frac{a^x}{\ln(a)}+C" />
                    </div>

                    <div id="section4-2" className="mx-2">
                        <h3>Logarithmic Functions</h3>

                        <p>
                            A logarithm with base <InlineMath math="a" /> is
                            written as <InlineMath math="\log_a(x)" />. It is
                            the inverse of <InlineMath math="a^x" />.
                        </p>

                        <p>The derivative rules are:</p>

                        <BoxedMath className="pt-2" math="\displaystyle \frac{d}{dx}\log_a(x)=\frac{1}{x\ln(a)}" /><br/><br/>
                        <BoxedMath className="pt-2" math="\displaystyle \frac{d}{dx}\log_a(u)=\frac{u'}{u\ln(a)}" />

                        <p>
                            The natural logarithm is a special case where the
                            base is <InlineMath math="e" />.
                        </p>

                        <p>For example:</p>

                        <ul>
                            <li><ScrollMath display math="f(x)=\log_2(3x+1)" /></li>
                            <li><ScrollMath display math="f'(x)=\frac{3}{(3x+1)\ln(2)}" /></li>
                        </ul>

                        <p>
                            Remember that <InlineMath math="\ln(a)" /> is a
                            constant when differentiating with
                            respect to <InlineMath math="x" />.
                        </p>
                    </div>

                    <PracticeSection id="inverse-functions-practice-4" problems={[
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=4^x" />.</>,
                            solution: <><InlineMath math="f'(x)=4^x\ln(4)" />.</>
                        },
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=3^{2x+1}" />.</>,
                            solution: <><InlineMath math="f'(x)=2\cdot3^{2x+1}\ln(3)" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\int 2^x\,dx" />.</>,
                            solution: <><ScrollMath display math="\frac{2^x}{\ln(2)}+C" />.</>
                        },
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=\log_2(3x+1)" />.</>,
                            solution: <><ScrollMath display math="f'(x)=\frac{3}{(3x+1)\ln(2)}" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\log_3(81)" />.</>,
                            solution: <><InlineMath math="4" />, since <InlineMath math="3^4=81" />.</>
                        },
                    ]} />
                </section>

                {/* Section 5 */}
                <section id="section5">
                    <h2>Inverse Trig</h2>

                    <p>
                        Inverse trigonometric functions reverse the operations
                        of the regular trigonometric functions. They are used
                        to find angles when given trigonometric ratios.
                    </p>

                    <p>
                        The inverse functions are written
                        using <InlineMath math="\sin^{-1}(x)" />, <InlineMath math="\cos^{-1}(x)" />,
                        and so on. These are also called <i>arcsine</i>, <i>arccosine</i>, and other
                        corresponding arc functions.
                    </p>

                    <div id="section5-1" className="mx-2">
                        <h3>Derivative Rules</h3>

                        <p>
                            The following table contains the derivatives of
                            the six inverse trigonometric functions.
                        </p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Derivative</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><InlineMath math="\sin^{-1}(u)" /></td>
                                        <td><ScrollMath math="\frac{u'}{\sqrt{1-u^2}}" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="\cos^{-1}(u)" /></td>
                                        <td><ScrollMath display math="-\frac{u'}{\sqrt{1-u^2}}" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="\tan^{-1}(u)" /></td>
                                        <td><ScrollMath display math="\frac{u'}{1+u^2}" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="\cot^{-1}(u)" /></td>
                                        <td><ScrollMath display math="-\frac{u'}{1+u^2}" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="\sec^{-1}(u)" /></td>
                                        <td><ScrollMath display math="\frac{u'}{|u|\sqrt{u^2-1}}" /></td>
                                    </tr>
                                    <tr>
                                        <td><InlineMath math="\csc^{-1}(u)" /></td>
                                        <td><ScrollMath display math="-\frac{u'}{|u|\sqrt{u^2-1}}" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            When the inside of an inverse trigonometric
                            function is another function, multiply by its
                            derivative using the chain rule.
                        </p>

                        <p>For example:</p>

                        <ul>
                            <li><ScrollMath display math="f(x)=\sin^{-1}(3x)" /></li>
                            <li><ScrollMath display math="f'(x)=\frac{3}{\sqrt{1-9x^2}}" /></li>
                        </ul>
                    </div>

                    <div id="section5-2" className="mx-2">
                        <h3>Integral Rules</h3>

                        <p>
                            Some common integrals produce inverse trigonometric
                            functions. These formulas are especially useful
                            when the integrand contains a quadratic expression.
                        </p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Integral Form</th>
                                        <th>Result</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>
                                            <ScrollMath display math="\int\frac{du}{\sqrt{a^2-u^2}}" />
                                        </td>
                                        <td>
                                            <ScrollMath math="\sin^{-1}\left(\frac{u}{a}\right)+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <ScrollMath display math="\int\frac{du}{a^2+u^2}" />
                                        </td>
                                        <td>
                                            <ScrollMath math="\frac1a\tan^{-1}\left(\frac{u}{a}\right)+C" />
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <ScrollMath display math="\int\frac{du}{u\sqrt{u^2-a^2}}" />
                                        </td>
                                        <td>
                                            <ScrollMath math="\frac1a\sec^{-1}\left(\frac{|u|}{a}\right)+C" />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            Here, <InlineMath math="a>0" /> is a constant.
                            These formulas can also be used when the numerator
                            contains the derivative of an inner function.
                        </p>

                        <p>For example:</p>

                        <ScrollMath display math="\int\frac{2}{\sqrt{9-4x^2}}\,dx" />

                        <p>Let:</p>

                        <ScrollMath display math="u=2x \quad" />
                        <ScrollMath display math="du=2\,dx" />

                        <p>Substitute:</p>

                        <ScrollMath display math="\int\frac{du}{\sqrt{9-u^2}}" />

                        <p>Apply the inverse sine rule:</p>

                        <BoxedMath math="\displaystyle \sin^{-1}\left(\frac{2x}{3}\right)+C" />
                    </div>

                    <PracticeSection id="inverse-functions-practice-5" problems={[
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=\sin^{-1}(3x)" />.</>,
                            solution: <><ScrollMath display math="f'(x)=\frac{3}{\sqrt{1-9x^2}}" />.</>
                        },
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=\tan^{-1}(2x)" />.</>,
                            solution: <><ScrollMath display math="f'(x)=\frac{2}{1+4x^2}" />.</>
                        },
                        {
                            prompt: <>Differentiate <InlineMath math="f(x)=\cos^{-1}(x^2)" />.</>,
                            solution: <><ScrollMath display math="f'(x)=-\frac{2x}{\sqrt{1-x^4}}" />.</>
                        },
                        {
                            prompt: <>Evaluate <ScrollMath display math="\displaystyle\int\frac{1}{\sqrt{16-x^2}}\,dx" />.</>,
                            solution: <><ScrollMath display math="\sin^{-1}\left(\frac{x}{4}\right)+C" />.</>
                        },
                        {
                            prompt: <>Evaluate <ScrollMath display math="\displaystyle\int\frac{1}{9+x^2}\,dx" />.</>,
                            solution: <><InlineMath math="\displaystyle \frac13\tan^{-1}\left(\frac{x}{3}\right)+C" />.</>
                        },
                    ]} />
                </section>

                {/* Section 6 */}
                <section id="section6">
                    <h2>L'Hopital's Rule</h2>

                    <p>
                        L'Hôpital's Rule is a method for evaluating limits
                        that produce certain indeterminate forms. It works
                        by differentiating the numerator and denominator
                        separately.
                    </p>

                    <BoxedMath math="\displaystyle \lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}" />

                    <p>
                        This rule can be used when the original limit has the
                        form <InlineMath math="\displaystyle\frac00" /> or <InlineMath math="\displaystyle\frac{\infty}{\infty}" />,
                        provided the appropriate conditions are satisfied.
                    </p>

                    <div id="section6-1" className="mx-2">
                        <h3>Indeterminate Forms</h3>

                        <p>
                            An indeterminate form occurs when directly
                            substituting a value into a limit does not give
                            enough information to determine its result.
                        </p>

                        <p>The two main forms for applying L'Hôpital's Rule directly are:</p>

                        <BoxedMath math="\displaystyle \frac00 \text{, } \frac{\infty}{\infty}" />

                        <p>For example, evaluate:</p>

                        <ScrollMath display math="\lim_{x\to0}\frac{e^x-1}{x}" />

                        <p>
                            Substituting <InlineMath math="x=0" /> gives <InlineMath math="\displaystyle\frac00" />,
                            so we can apply L'Hôpital's Rule.
                        </p>

                        <ScrollMath display math="=\lim_{x\to0}\frac{e^x}{1}" />

                        <BoxedMath math="=1" />

                        <p>
                            L'Hôpital's Rule can be applied repeatedly if
                            differentiating once does not resolve the limit.
                        </p>

                        <p>Another example:</p>

                        <ScrollMath display math="\lim_{x\to\infty}\frac{x^2}{e^x}" />
                        <ScrollMath display math="=\lim_{x\to\infty}\frac{2x}{e^x}" />
                        <ScrollMath display math="=\lim_{x\to\infty}\frac{2}{e^x}" />

                        <BoxedMath math="=0" />

                        <p>Other indeterminate forms include:</p>

                        <div className="table-responsive my-3">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Form</th>
                                        <th>How to Handle It</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><ScrollMath math="0\cdot\infty" /></td>
                                        <td>Rewrite as a quotient.</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\infty-\infty" /></td>
                                        <td>Combine terms into a single quotient.</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="0^0" /></td>
                                        <td>Take the natural logarithm.</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="1^\infty" /></td>
                                        <td>Take the natural logarithm.</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\infty^0" /></td>
                                        <td>Take the natural logarithm.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div id="section6-2" className="mx-2">
                        <h3>Indeterminate Power Forms</h3>

                        <p>
                            When a limit involves a function raised to another
                            function, such as <InlineMath math="f(x)^{g(x)}" />,
                            we can use logarithms to transform the expression
                            into a product.
                        </p>

                        <p>The general process is:</p>

                        <ol>
                            <li>
                                Let <InlineMath math="y=f(x)^{g(x)}" />.
                            </li>
                            <li>
                                Take the natural logarithm of both sides.
                            </li>
                            <li>
                                Rewrite as <InlineMath math="\ln(y)=g(x)\ln(f(x))" />.
                            </li>
                            <li>
                                Evaluate the new limit, using L'Hôpital's Rule
                                if needed.
                            </li>
                            <li>
                                Exponentiate the result to find the original
                                limit.
                            </li>
                        </ol>

                        <p>For example, evaluate:</p>

                        <ScrollMath display math="\lim_{x\to\infty}\left(1+\frac1x\right)^x" />

                        <p>Let:</p>

                        <ScrollMath display math="y=\left(1+\frac1x\right)^x" />

                        <p>Take the natural logarithm:</p>

                        <ScrollMath display math="\ln(y)=x\ln\left(1+\frac1x\right)" />

                        <p>Rewrite as a quotient:</p>

                        <ScrollMath display math="\ln(y)=\frac{\ln\left(1+\frac1x\right)}{\frac1x}" />

                        <p>Applying L'Hôpital's Rule:</p>

                        <ScrollMath
                            display
                            math="\lim_{x\to\infty}\frac{\displaystyle\frac{-1}{x^2\left(1+\frac1x\right)}}{\displaystyle-\frac1{x^2}}"
                        />

                        <ScrollMath display math="=\lim_{x\to\infty}\frac{1}{1+\frac1x}=1" />

                        <p>
                            Since the limit of <InlineMath math="\ln(y)" /> is 1,
                            exponentiate to get the original limit:
                        </p>

                        <BoxedMath math="y=e^1=e" />

                        <p>Therefore:</p>

                        <BoxedMath className="pt-2" math="\lim_{x\to\infty}\left(1+\frac1x\right)^x=e" />
                    </div>

                    <PracticeSection id="inverse-functions-practice-6" problems={[
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\lim_{x\to0}\frac{e^{2x}-1}{x}" /> using L'Hopital's Rule.</>,
                            solution: <>Differentiate numerator and denominator: <InlineMath math="\lim_{x\to0}2e^{2x}=2" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}" />.</>,
                            solution: <>Applying L'Hopital's Rule twice gives <ScrollMath display math="\lim_{x\to\infty}\frac{2}{e^x}=0" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\lim_{x\to0}\frac{\ln(1+x)}{x}" />.</>,
                            solution: <>L'Hopital's Rule gives <ScrollMath display math="\lim_{x\to0}\frac{1}{1+x}=1" />.</>
                        },
                        {
                            prompt: <>Evaluate <InlineMath math="\displaystyle\lim_{x\to\infty}\left(1+\frac{2}{x}\right)^x" />.</>,
                            solution: <>Take the natural logarithm or use the standard exponential limit. The result is <InlineMath math="e^2" />.</>
                        },
                    ]} />
                </section>
            </div>
        </>
    );
}