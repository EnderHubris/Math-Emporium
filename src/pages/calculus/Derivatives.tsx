import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";
import { Coordinates, Mafs, Plot, Point, Line } from "mafs";
import { InlineMath } from "react-katex";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Tangent and Secant Lines",
        subsections: [
            { id: "section1-1", title: "Tangent Equations" },
            { id: "section1-2", title: "Secant Equations" },
        ]
    },
    {
        id: "section2",
        title: "Derivative Rules",
        subsections: [
            { id: "section2-1", title: "Basic Rules" },
            { id: "section2-2", title: "Product/Quotient Rule" },
            { id: "section2-3", title: "Power Rule" },
            { id: "section2-4", title: "Chain Rule" }
        ]
    },
    {
        id: "section3",
        title: "Implicit Derivatives",
        subsections: [
            { id: "section3-1", title: "Solving Explicitly" },
            { id: "section3-2", title: "Solving Implicitly" }
        ]
    },
    {
        id: "section4",
        title: "Related Rates",
        subsections: []
    },
    {
        id: "section5",
        title: "Linear Approximations & Differentials",
        subsections: [
            { id: "section5-1", title: "Linear Approximations" },
        ]
    }
];

export default function Derivatives() {
    return (
        <>
            <h1>Derivatives</h1>
            <p className="text-muted">
                Derivatives measure instantaneous rates of change
                and slopes of tangent lines.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* SECTION 1: TANGENT AND SECANT LINES */}
                <section id="section1" className="mt-2">
                    <h2>Tangent and Secant Lines</h2>

                    <div id="section1-1" className="mx-5 mt-4">
                        <h3>Tangent Equations</h3>
                        <p>
                            A tangent line has the same instantaneous slope
                            as the function at the point of tangency.
                            Use point-slope form after finding the derivative.
                        </p>

                        <p>
                            The slope of these tangent lines can be
                            computed by evaluating <ScrollMath math="\lim_{h \to 0}(\frac{f(a+h)-f(a)}{h})" /> based
                            on some point <InlineMath math="(a, f(a))" />
                        </p>

                        <h4>Example: Tangent Line</h4>
                        <ScrollMath display math="f(x)=x^2 \text{, at point } (1,1)" />

                        <div>
                            <p><b>Step 1:</b> Evaluate the limit to find the slope for the tangent equation</p>
                            <div>
                                <ScrollMath math="\lim_{h \to 0}(\frac{f(1+h)-f(1)}{h})" /><br/>
                                <ScrollMath math="\lim_{h \to 0}(\frac{(1+h)^2-1}{h})" /><br/>
                                <ScrollMath math="\lim_{h \to 0}(\frac{h^2+2h+1-1}{h}) = \lim_{h \to 0}(\frac{h^2+2h}{h})" /><br/>
                                <ScrollMath math="\lim_{h \to 0}(\frac{h^2+2h}{h}) = \lim_{h \to 0}(\frac{h(h+2)}{h})" /><br/>
                                <ScrollMath math="\lim_{h \to 0}(\frac{h(h+2)}{h}) = \lim_{h \to 0}(h+2)" /><br/>
                                <BoxedMath math="m = 2" />
                            </div>

                            <p><b>Step 2:</b> Substitute known values into the Point-Slope Equation and simplify</p>
                            <div>
                                <ScrollMath math="y-1 = 2(x-1) \rightarrow y = 2(x-1)+1 \rightarrow y = 2x-1" /><br/>
                                <BoxedMath math="y=2x-1" />
                            </div>
                        </div>

                        <h4>Visual Comparison</h4>

                        <Mafs
                            viewBox={{ x: [-1, 2], y: [-2, 3] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x ** 2} color="#3b82f6" />

                            <Plot.OfX y={(x) => 2 * x - 1} color="#dc2626" />
                            <Point x={1} y={1} color="#dc2626" />
                        </Mafs>
                        <p>Fig 1. Tangent Line</p>

                        <ul>
                            <li style={{ color: "#3b82f6" }}>Blue: Function</li>
                            <li style={{ color: "#dc2626" }}>Red: Tangent line</li>
                        </ul>
                    </div>

                    <div id="section1-2" className="mx-5 mt-4">
                        <h3>Secant Equations</h3>
                        <p>
                            A secant line passes through two distinct points
                            on a function. Its slope is the average rate
                            of change.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="m=\frac{f(b)-f(a)}{b-a},\quad a\ne b"
                        />

                        <h4>Example: Secant Line</h4>
                        <ScrollMath
                            display
                            math="f(x)=x^2,\quad a=1,\quad b=3"
                        />

                        <p>
                            Find the slope and substitute either
                            point <InlineMath math="(a, f(a)) \text{ or } (b, f(b))" /> into
                            the point-slope form equation.
                        </p>

                        <ScrollMath
                            display
                            math="\begin{aligned} &m=\frac{9-1}{3-1}=4 \\ &y-1 = 4(x-1) \end{aligned}"
                        /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="y=4x-3"
                        />

                        <h4>Visual Comparison</h4>

                        <Mafs
                            viewBox={{ x: [-1, 4], y: [-1, 12] }}
                            pan={false}
                            preserveAspectRatio={false}
                        >
                            <Coordinates.Cartesian />
                            <Plot.OfX y={(x) => x ** 2} color="#3b82f6" />
                            
                            <Plot.OfX y={(x) => 4 * x - 3} color="#47dc26" />
                            <Point x={1} y={1} color="#47dc26" />
                            <Point x={3} y={9} color="#47dc26" />
                        </Mafs>
                        <p>Fig 2. Secant Line</p>

                        <ul>
                            <li style={{ color: "#3b82f6" }}>Blue: Function</li>
                            <li style={{ color: "#47dc26" }}>Green: Secant line</li>
                        </ul>
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="derivatives-practice-1"
                            problems={[
                                {
                                    prompt: <>Find the tangent line for <ScrollMath math="f(x)=\frac3x \text{ at the point } (3, 1)" />.</>,
                                    solution: <ScrollMath math="y=-\frac13x+2" />
                                },
                                {
                                    prompt: <>Find the secant line for <ScrollMath math="f(x)=\frac3x \text{ at the points } (3, 1), (\frac12, 6)" />.</>,
                                    solution: <ScrollMath math="y=-6x+9" />
                                },
                                {
                                    prompt: <>Find the tangent line for <ScrollMath math="f(x)=x^2+2x \text{ at the point } (1, 3)" />.</>,
                                    solution: <ScrollMath math="y=4x-1" />
                                },
                                {
                                    prompt: <>Find the tangent line for <ScrollMath math="f(x)=x^3 \text{ at the point } (2, 8)" />.</>,
                                    solution: <ScrollMath math="y=12x-16" />
                                },
                                {
                                    prompt: <>Find the tangent line for <ScrollMath math="f(x)=\sqrt{x} \text{ at the point } (4, 2)" />.</>,
                                    solution: <ScrollMath math="y=\frac14x+1" />
                                },
                                {
                                    prompt: <>Find the tangent line for <ScrollMath math="f(x)=\frac{4}{x} \text{ at the point } (2, 2)" />.</>,
                                    solution: <ScrollMath math="y=-x+4" />
                                },
                                {
                                    prompt: <>Find the tangent line for <ScrollMath math="f(x)=x^2-4x+1 \text{ at the point } (3, -2)" />.</>,
                                    solution: <ScrollMath math="y=2x-8" />
                                },
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 2: DERIVATIVE RULES */}
                <section id="section2" className="mt-2">
                    <h2>Derivative Rules</h2>

                    <div id="section2-1" className="mx-5 mt-4">
                        <h3>Basic Rules</h3>
                        <p>
                            We previously covered how we can find the derivative of a function by finding
                            the tangent line using limits, from this point forward we will be exploring the
                            many rules used to perform quicker computation of derivatives.
                        </p>
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Derivative Reference Table</h3>

                        <div className="table-responsive">
                            <table className="table table-bordered align-middle">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Derivative</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Constant</td>
                                        <td><ScrollMath math="\frac{d}{dx} C = 0" /></td>
                                    </tr>
                                    <tr>
                                        <td>Identity</td>
                                        <td><ScrollMath math="\frac{d}{dx} x=1" /></td>
                                    </tr>
                                    <tr>
                                        <td>Power</td>
                                        <td><ScrollMath math="\frac{d}{dx}(x^n)=n \cdot x^{n-1}" /></td>
                                    </tr>
                                    <tr>
                                        <td>Constant Multiple</td>
                                        <td><ScrollMath math="\frac{d}{dx}(C \cdot f(x))=C \cdot \frac{d}{dx}f(x)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Sums & Differences</td>
                                        <td><ScrollMath math="\frac{d}{dx}(f(x) \pm g(x)) = \frac{d}{dx}f(x) \pm \frac{d}{dx}g(x)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Sine</td>
                                        <td><ScrollMath math="\frac{d}{dx}(\sin x)=\cos x" /></td>
                                    </tr>
                                    <tr>
                                        <td>Cosine</td>
                                        <td><ScrollMath math="\frac{d}{dx}(\cos x)=-\sin x" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div>
                            <h4>Example Problems:</h4>
                            <p>
                                <b>Example 1:</b> Find the derivative for <ScrollMath math="y=x^7 - \frac{2}{ \vphantom{\Large b} x^4}" />
                            </p>

                            <ScrollMath math="x^7 - \frac{2}{ \vphantom{\Large b} x^4} \rightarrow x^7 - 2x^{-4}" /><br/>
                            <ScrollMath math="x^7 - 2x^{-4} \rightarrow 7x^6 - (-4)2x^{-5} \rightarrow 7x^6 + 8x^{-5}" /><br/>
                            <BoxedMath className="scroll-math" math="y' = 7x^6 + 8x^{-5}" />

                            {/* Example 2: Sine and Cosine */}
                            <p className="mt-3">
                                <b>Example 2:</b> Find the derivative for <ScrollMath math="y=\sin{x}+\cos{x}" />
                            </p>

                            <ScrollMath math="\frac{d}{dx}(\sin{x})=\cos{x}" /><br/>
                            <ScrollMath math="\frac{d}{dx}(\cos{x})=-\sin{x}" /><br/>
                            <ScrollMath math="\sin{x}+\cos{x} \rightarrow \cos{x}+(-\sin{x})" /><br/>
                            <BoxedMath className="scroll-math" math="y'=\cos{x}-\sin{x}" />

                            {/* Example 3: Constant Multiples */}
                            <p className="mt-3">
                                <b>Example 3:</b> Find the derivative for <ScrollMath math="y=5x^4" />
                            </p>

                            <ScrollMath math="5x^4 \rightarrow 5\frac{d}{dx}(x^4)" /><br/>
                            <ScrollMath math="5\frac{d}{dx}(x^4) \rightarrow 5(4x^3)" /><br/>
                            <BoxedMath className="scroll-math" math="y'=20x^3" />

                            {/* Example 4: Sums and Differences */}
                            <p className="mt-3">
                                <b>Example 4:</b> Find the derivative for <ScrollMath math="y=x^5+3x^3-2x^2" />
                            </p>

                            <ScrollMath math="x^5+3x^3-2x^2" /><br/>
                            <ScrollMath math="\rightarrow 5x^4+3(3x^2)-2(2x)" /><br/>
                            <ScrollMath math="\rightarrow 5x^4+9x^2-4x" /><br/>
                            <BoxedMath className="scroll-math" math="y'=5x^4+9x^2-4x" />

                            {/* Example 5: Power Rule, Sine, and Constant */}
                            <p className="mt-3">
                                <b>Example 5:</b> Find the derivative for <ScrollMath math="y=4x^3+2\sin{x}+7" />
                            </p>

                            <ScrollMath math="4x^3+2\sin{x}+7" /><br/>
                            <ScrollMath math="\rightarrow 4(3x^2)+2\cos{x}+0" /><br/>
                            <ScrollMath math="\rightarrow 12x^2+2\cos{x}" /><br/>
                            <BoxedMath className="scroll-math" math="y'=12x^2+2\cos{x}" />
                        </div>
                    </div>

                    <div id="section2-2" className="mx-5 mt-4">
                        <h3>Product/Quotient Rule</h3>
                        <div className="table-responsive">
                            <table className="table table-bordered align-middle">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Derivative</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Tangent</td>
                                        <td><ScrollMath math="\frac{d}{dx} \tan(x) = \sec^2(x)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Cotangent</td>
                                        <td><ScrollMath math="\frac{d}{dx} \tan(x) = \sec^2(x)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Secant</td>
                                        <td><ScrollMath math="\frac{d}{dx} \sec(x) = \sec(x) \cdot \tan(x)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Cosecant</td>
                                        <td><ScrollMath math="\frac{d}{dx} \csc(x) = -\csc(x) \cdot \cot(x)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Quotient Rule</td>
                                        <td><ScrollMath math="\displaystyle \frac{d}{dx} \left( \frac fg \right) = \frac{f'g - g'f}{g^2}" /></td>
                                    </tr>
                                    <tr>
                                        <td>Product</td>
                                        <td><ScrollMath math="\frac{d}{dx} (f \cdot g) = f'g + g'f" /></td>
                                    </tr>
                                    <tr>
                                        <td>Large Product</td>
                                        <td><ScrollMath math="\frac{d}{dx} (f \cdot g \cdot h) = f'gh + g'fh + h'fg" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div>
                            <p>
                                <b>Example 1:</b> Find the derivative for <ScrollMath display math="f(x)=\left(\frac{1}{x^2}-\frac{2}{x^5}\right)\left(3\sin(x)+7\cos(x)\right)" />
                            </p>

                            <p>First, rewrite the fractions using negative exponents:</p>

                            <ScrollMath display math="f(x)=\left(x^{-2}-2x^{-5}\right)\left(3\sin(x)+7\cos(x)\right)" />

                            <p>Let each factor be its own function:</p>

                            <ScrollMath math="u=x^{-2}-2x^{-5}" /><br/>
                            <ScrollMath math="v=3\sin(x)+7\cos(x)" /><br/>

                            <p>Find the derivative of each factor:</p>

                            <ScrollMath math="u'=-2x^{-3}+10x^{-6}" /><br/>
                            <ScrollMath math="v'=3\cos(x)-7\sin(x)" /><br/>

                            <p>Apply the product rule:</p>

                            <BoxedMath
                                className="scroll-math"
                                math="f'(x)=u'v+uv'"
                            />

                            <p>Substitute the original functions and their derivatives:</p>

                            <ScrollMath
                                display
                                math="\begin{aligned} f'(x)={}&\left(-2x^{-3}+10x^{-6}\right)\left(3\sin(x)+7\cos(x)\right) \\ &+\left(x^{-2}-2x^{-5}\right)\left(3\cos(x)-7\sin(x)\right) \end{aligned}"
                            />

                            <p>Rewrite using positive exponents:</p>

                            <BoxedMath
                                className="scroll-math"
                                math="\begin{aligned} f'(x)={}&\left(-\frac{2}{x^3}+\frac{10}{x^6}\right)\left(3\sin(x)+7\cos(x)\right) \\ &+\left(\frac{1}{x^2}-\frac{2}{x^5}\right)\left(3\cos(x)-7\sin(x)\right) \end{aligned}"
                            />
                        </div>
                    </div>

                    <div id="section2-3" className="mx-5 mt-4">
                        <h3>Power Rule</h3>
                        <p>
                            <b>Power Rule:</b> <ScrollMath display math="\frac{d}{dx} [g(x)]^n = n \cdot [g(x)]^{n-1} \cdot \frac{d}{dx}g(x)"/>
                        </p>

                        <div>
                            <p>
                                <b>Example:</b> Find the derivative for <br/> <ScrollMath display math="y = (5x-2)^4(6x^3+9)^{\displaystyle \frac13}" />
                            </p>

                            <p>
                                Since the function contains two factors, we must use the product rule.
                            </p>

                            <ScrollMath display math="u=(5x-2)^4 \qquad v=(6x^3+9)^{\displaystyle \frac13}" />

                            <p>
                                Find the derivative of each factor using the power rule:
                            </p>

                            <ScrollMath display math="u'=4(5x-2)^3(5)" /><br/>
                            <ScrollMath display math="u'=20(5x-2)^3" /><br/>

                            <ScrollMath display math="v'=\frac13(6x^3+9)^{\displaystyle -\frac23}(18x^2)" /><br/>
                            <ScrollMath display math="v'=6x^2(6x^3+9)^{\displaystyle -\frac23}" /><br/>

                            <p>Apply the product rule:</p>

                            <ScrollMath display math="y'=u'v+uv'" /><br/>

                            <BoxedMath
                                className="scroll-math"
                                math="\displaystyle y'=20(5x-2)^3(6x^3+9)^{\displaystyle \frac13}+(5x-2)^4(6x^3+9)^{\displaystyle -\frac23}(6x^2)"
                            />
                        </div>
                    </div>

                    <div id="section2-4" className="mx-5 mt-4">
                        <h3>Chain Rule</h3>
                        <p>
                            <b>Chain Rule:</b> <ScrollMath display math="\frac{d}{dx} f(g(x)) = f'(g(x)) \cdot g'(x)"/>
                        </p>

                        <div>
                            <p>
                                <b>Example:</b> Find the derivative for <ScrollMath display math="y = \sec^2(7x)" />
                            </p>

                            <p>
                                First, rewrite the function to identify the outer power:
                            </p>

                            <ScrollMath display math="y=[\sec(7x)]^2" />

                            <p>
                                Differentiate the outer function while keeping the inside unchanged:
                            </p>

                            <ScrollMath display math="y'=2\sec(7x)\cdot\frac{d}{dx}[\sec(7x)]" />

                            <p>
                                Recall the derivative of secant:
                            </p>

                            <ScrollMath display math="\frac{d}{dx}[\sec(x)]=\sec(x)\tan(x)" />

                            <p>
                                Differentiate the secant function and multiply by the derivative of the inside, <ScrollMath math="7x" />:
                            </p>

                            <ScrollMath display math="\frac{d}{dx}[\sec(7x)]=\sec(7x)\tan(7x)(7)" /><br/>

                            <ScrollMath display math="\frac{d}{dx}[\sec(7x)]=7\sec(7x)\tan(7x)" /><br/>

                            <p>Substitute into the original derivative:</p>

                            <ScrollMath display math="y'=2\sec(7x)\cdot7\sec(7x)\tan(7x)" /><br/>

                            <ScrollMath display math="y'=14\sec(7x)\sec(7x)\tan(7x)" /><br/>

                            <BoxedMath
                                className="scroll-math"
                                math="y'=14\sec^2(7x)\tan(7x)"
                            />
                        </div>
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="derivatives-practice-2"
                            problems={[
                                {
                                    prompt: <>Find the derivative for <ScrollMath math="y=(3x+2)^5" />.</>,
                                    solution: <ScrollMath math="y'=15(3x+2)^4" />
                                },
                                {
                                    prompt: <>Find the derivative for <ScrollMath math="y=\sqrt{4x^2+1}" />.</>,
                                    solution: <ScrollMath display math="y'=\frac{4x}{\sqrt{4x^2+1}}" />
                                },
                                {
                                    prompt: <>Find the derivative for <ScrollMath math="y=\sin(5x)" />.</>,
                                    solution: <ScrollMath math="y'=5\cos(5x)" />
                                },
                                {
                                    prompt: <>Find the derivative for <ScrollMath math="y=\cos^3(x)" />.</>,
                                    solution: <ScrollMath math="y'=-3\cos^2(x)\sin(x)" />
                                },
                                {
                                    prompt: <>Find the derivative for <ScrollMath math="y=(2x-1)^4(x^2+3)" />.</>,
                                    solution: <ScrollMath math="y'=8(2x-1)^3(x^2+3)+2x(2x-1)^4" />
                                },
                                {
                                    prompt: <>Find the derivative for <ScrollMath math="y=x^2\sin(3x)" />.</>,
                                    solution: <ScrollMath math="y'=2x\sin(3x)+3x^2\cos(3x)" />
                                },
                                {
                                    prompt: <>Find the derivative for <ScrollMath display math="y=\frac{1}{(x^2+4)^3}" />.</>,
                                    solution: <ScrollMath display math="y'=-\frac{6x}{(x^2+4)^4}" />
                                },
                                {
                                    prompt: <>Find the derivative for <ScrollMath math="y=\tan^2(4x)" />.</>,
                                    solution: <ScrollMath math="y'=8\tan(4x)\sec^2(4x)" />
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 3: IMPLICIT DERIVATIVES */}
                <section id="section3" className="mt-2">
                    <h2>Implicit Derivatives</h2>

                    <div id="section3-1" className="mx-5 mt-4">
                        <h3>Solving Explicitly</h3>
                        <p>
                            When we want to solve <b>explicitly</b> this means solve for <b><InlineMath math="y" /></b>.
                        </p>

                        <div>
                            <b>Example:</b> <ScrollMath math="x^2+y^2 = 9" /><br/>
                            <ScrollMath math="y^2 = 9 - x^2" /><br/>
                            <ScrollMath math="y = \sqrt{9 - x^2}" />
                        </div>
                    </div>

                    <div id="section3-2" className="mx-5 mt-4">
                        <h3>Solving Implicitly</h3>
                        <p>
                            When we want to solve <b>implicitly</b> this means solve for <b><InlineMath math="y'" /></b>.
                        </p>

                        <div>
                            <b>Example:</b> <ScrollMath math="x^2+y^2 = 9" /><br/>
                            <ScrollMath math="2x+ (2y \cdot y') = 0" /><br/>
                            <ScrollMath math="2y \cdot y' = -2x" /><br/>
                            <ScrollMath math="y' = -\frac{2x}{2y} = -\frac{x}{y}" />

                            <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                                <p>Now we need to substitute for y so only x remains.</p>
                            </div>

                            <ScrollMath math="y = \sqrt{9 - x^2} \quad y' = -\frac{x}{\displaystyle \sqrt{9 - x^2}}" /><br/>
                            <BoxedMath className="scroll-math" math="y' = -\frac{x}{\displaystyle \sqrt{9 - x^2}}" />
                        </div>
                    </div>

                    <div className="mx-5 mt-4">
                        <b>Example 1:</b> Implicitly solve <ScrollMath display math="2x^3+x^2y-xy^3=3" />

                        <p>Differentiate both sides using the product rule:</p>

                        <ScrollMath
                            display
                            math="6x^2+2xy+x^2y'-y^3-3xy^2y'=0"
                        />

                        <p>Move the terms without <InlineMath math="y'" /> to the other side:</p>

                        <ScrollMath
                            display
                            math="x^2y'-3xy^2y'=y^3-6x^2-2xy"
                        />

                        <p>Factor out <InlineMath math="y'" />:</p>

                        <ScrollMath
                            display
                            math="y'(x^2-3xy^2)=y^3-6x^2-2xy"
                        />

                        <p>Divide to isolate <InlineMath math="y'" />:</p>

                        <BoxedMath
                            className="scroll-math"
                            math="\displaystyle y'=\frac{y^3-6x^2-2xy}{x^2-3xy^2}"
                        />

                        <hr />

                        <b>Example 2:</b> Implicitly solve <ScrollMath display math="y\cdot\cos(x)=2x^2+4y^2" />

                        <p>Differentiate both sides using the product rule:</p>

                        <ScrollMath
                            display
                            math="y'\cos(x)-y\sin(x)=4x+8yy'"
                        />

                        <p>Move the terms containing <InlineMath math="y'" /> to one side:</p>

                        <ScrollMath
                            display
                            math="y'\cos(x)-8yy'=4x+y\sin(x)"
                        />

                        <p>Factor out <InlineMath math="y'" />:</p>

                        <ScrollMath
                            display
                            math="y'(\cos(x)-8y)=4x+y\sin(x)"
                        />

                        <p>Divide to isolate <InlineMath math="y'" />:</p>

                        <BoxedMath
                            className="scroll-math"
                            math="\displaystyle y'=\frac{4x+y\sin(x)}{\cos(x)-8y}"
                        />

                        <hr />

                        <b>Example 3:</b> Implicitly solve <ScrollMath display math="6\cos(x)\sin(y)=4" />

                        <p>Differentiate both sides using the product rule:</p>

                        <ScrollMath
                            display
                            math="-6\sin(x)\sin(y)+6\cos(x)\cos(y)y'=0"
                        />

                        <p>Move the first term to the other side:</p>

                        <ScrollMath
                            display
                            math="6\cos(x)\cos(y)y'=6\sin(x)\sin(y)"
                        />

                        <p>Divide both sides to isolate <InlineMath math="y'" />:</p>

                        <ScrollMath
                            display
                            math="y'=\frac{6\sin(x)\sin(y)}{6\cos(x)\cos(y)}"
                        /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\displaystyle y'=\tan(x)\tan(y)"
                        />
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="derivatives-practice-3"
                            problems={[
                                {
                                    prompt: <ScrollMath math="x^2+y^2=25" />,
                                    solution: <ScrollMath math="y'=-\frac{x}{y}" />
                                },
                                {
                                    prompt: <ScrollMath math="x^3+y^3=8" />,
                                    solution: <ScrollMath display math="y'=-\frac{x^2}{y^2}" />
                                },
                                {
                                    prompt: <ScrollMath math="xy+x^2=10" />,
                                    solution: <ScrollMath math="y'=-\frac{y+2x}{x}" />
                                },
                                {
                                    prompt: <ScrollMath math="\sin(y)+x^2=4" />,
                                    solution: <ScrollMath math="y'=-\frac{2x}{\cos(y)}" />
                                },
                                {
                                    prompt: <ScrollMath math="y^2+xy=6" />,
                                    solution: <ScrollMath math="y'=-\frac{y}{2y+x}" />
                                },
                                {
                                    prompt: <ScrollMath math="e^y+xy=5" />,
                                    solution: <ScrollMath display math="y'=-\frac{y}{e^y+x}" />
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 4: RELATED RATES */}
                <section id="section4" className="mt-2">
                    <h2>Related Rates</h2>

                    <div className="mx-5 mt-4">
                        <p>
                            <b>Related rates</b> problems involve finding how quickly one quantity
                            changes in relation to another quantity. Since both quantities change
                            over time, we use implicit differentiation with respect to time.
                        </p>

                        <p>
                            When differentiating a variable with respect to time, we
                            use <InlineMath math="\displaystyle \frac{dx}{dt}" /> to represent its rate of change.
                        </p>

                        <hr />

                        <h3>Example 1: Volume of an Expanding Cube</h3>

                        <p>
                            The sides of a cube are expanding at a rate of <InlineMath math="2\text{ cm/min}" />.
                            Find the rate at which the volume is increasing when each side
                            is <InlineMath math="5\text{ cm}" /> long.
                        </p>

                        <p>Start with the volume formula for a cube:</p>

                        <ScrollMath display math="V=s^3" />

                        <p>Differentiate both sides with respect to time:</p>

                        <ScrollMath display math="\frac{dV}{dt}=3s^2\frac{ds}{dt}" />

                        <p>Substitute the given values:</p>

                        <ScrollMath display math="\frac{dV}{dt}=3(5)^2(2)" /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\frac{dV}{dt}=150\text{ cm}^3/\text{min}"
                        />

                        <p>
                            The volume of the cube is increasing at
                            <b> 150 cm³/min</b>.
                        </p>

                        <hr />

                        <h3>Example 2: Filling a Cylindrical Tank</h3>

                        <p>
                            Water is being pumped into a cylindrical tank with a radius of <InlineMath math="3\text{ ft}" />.
                            The water level is rising at <InlineMath math="2\text{ in/min}" />. Find how fast is the height
                            of the water increasing.
                        </p>

                        <p>Start with the volume formula for a cylinder:</p>

                        <ScrollMath display math="V=\pi r^2h" />

                        <p>Since the radius is constant, differentiate with respect to time:</p>

                        <ScrollMath display math="\frac{dV}{dt}=\pi r^2\frac{dh}{dt}" />

                        <p>Take note of the following:</p>

                        <ScrollMath display math="r = 3, \frac{dV}{dt}=2" /> thus when we want to look at the change of height
                        we can see that <ScrollMath display math="\frac{dh}{dt} = \frac{\frac{dV}{dt}}{\pi r^2} = \frac{2}{9\pi}" /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\frac{dh}{dt} = \frac{2}{9\pi}"
                        />

                        <hr />

                        <h3>Example 3: A Melting Snowball</h3>

                        <p>
                            A snowball melts so that its surface area decreases at a rate of <InlineMath math="1\text{ cm}^2/\text{min}" />.
                            Find the rate at which its diameter decreases when the diameter is <InlineMath math="10\text{ cm}" />.
                        </p>

                        <p>Start with the surface area formula for a sphere:</p>

                        <ScrollMath display math="A=4\pi r^2" />

                        <p>Since the diameter is twice the radius, rewrite the formula:</p>

                        <ScrollMath display math="A=\pi d^2" />

                        <p>Differentiate both sides with respect to time:</p>

                        <ScrollMath display math="\frac{dA}{dt}=2\pi d\frac{dd}{dt}" />

                        <p>Substitute the given values:</p>

                        <ScrollMath display math="1=2\pi(10)\frac{dd}{dt}" />

                        <p>Divide both sides to isolate the diameter's rate of change:</p>

                        <BoxedMath
                            className="scroll-math"
                            math="\frac{dd}{dt}=\frac{1}{20\pi}\text{ cm/min}"
                        />

                        <p>
                            The diameter is decreasing at approximately
                            <b> 0.0159 cm/min</b>.
                        </p>

                        <hr />

                        <h3>Example 4: A Plane and a Radar Station</h3>

                        <p>
                            A plane flies horizontally at an altitude of <InlineMath math="3" /> miles
                            and a speed of <InlineMath math="420\text{ mph}" />. It passes directly over a
                            radar station. Find the rate at which the distance from the plane to the station
                            is increasing when the plane is <InlineMath math="4" /> miles away from the station.
                        </p>

                        <p>Let:</p>

                        <ul>
                            <li><InlineMath math="x" /> = horizontal distance from the station.</li>
                            <li><InlineMath math="z" /> = distance from the plane to the station.</li>
                        </ul>

                        <p>Using the Pythagorean theorem:</p>

                        <ScrollMath display math="x^2+3^2=z^2" />

                        <p>Differentiate both sides with respect to time:</p>

                        <ScrollMath display math="2x\frac{dx}{dt}=2z\frac{dz}{dt}" />

                        <p>Simplify and isolate the rate we want:</p>

                        <ScrollMath display math="\frac{dz}{dt}=\frac{x}{z}\frac{dx}{dt}" />

                        <p>Find the horizontal distance when the plane is 4 miles away:</p>

                        <ScrollMath display math="x^2+3^2=4^2" /><br/>

                        <ScrollMath display math="x^2=7 \quad \Rightarrow \quad x=\sqrt{7}" />

                        <p>Substitute the known values:</p>

                        <ScrollMath
                            display
                            math="\frac{dz}{dt}=\frac{\sqrt{7}}{4}(420)"
                        /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\frac{dz}{dt}=105\sqrt{7}\text{ mph}"
                        />

                        <p>
                            The distance between the plane and the radar station is increasing
                            at approximately <b>277.8 mph</b>.
                        </p>

                        <hr />

                        <h3>Example 5: Two Cars Moving Apart</h3>

                        <p>
                            Two cars start moving from the same point. One travels south at <InlineMath math="60\text{ mph}" /> and
                            the other travels west at <InlineMath math="25\text{ mph}" />. At what rate is the distance
                            between the cars increasing after 2 hours?
                        </p>

                        <p>Let:</p>

                        <ul>
                            <li><InlineMath math="x" /> = distance traveled west.</li>
                            <li><InlineMath math="y" /> = distance traveled south.</li>
                            <li><InlineMath math="z" /> = distance between the cars.</li>
                        </ul>

                        <p>Using the Pythagorean theorem:</p>

                        <ScrollMath display math="x^2+y^2=z^2" />

                        <p>Differentiate both sides with respect to time:</p>

                        <ScrollMath display math="2x\frac{dx}{dt}+2y\frac{dy}{dt}=2z\frac{dz}{dt}" />

                        <p>Simplify and isolate the rate we want:</p>

                        <ScrollMath display math="\frac{dz}{dt}=\frac{x\frac{dx}{dt}+y\frac{dy}{dt}}{z}" />

                        <p>Find how far each car has traveled after 2 hours:</p>

                        <ScrollMath display math="x=25(2)=50\text{ miles}" /><br/>
                        <ScrollMath display math="y=60(2)=120\text{ miles}" />

                        <p>Find the distance between the cars:</p>

                        <ScrollMath display math="z=\sqrt{50^2+120^2}=130\text{ miles}" />

                        <p>Substitute the known values:</p>

                        <ScrollMath
                            display
                            math="\frac{dz}{dt}=\frac{50(25)+120(60)}{130}"
                        /><br/>

                        <BoxedMath
                            className="scroll-math"
                            math="\frac{dz}{dt}=65\text{ mph}"
                        />

                        <p>
                            The distance between the cars is increasing at
                            <b> 65 mph</b>.
                        </p>
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="derivatives-practice-4"
                            problems={[
                                {
                                    prompt: (
                                        <>
                                            The side of a cube is increasing at <InlineMath math="3\text{ cm/min}" />.
                                            Find the rate at which its volume is increasing
                                            when the side is <InlineMath math="4\text{ cm}" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="144\text{ cm}^3/\text{min}" />
                                },
                                {
                                    prompt: (
                                        <>
                                            A cylindrical tank has a radius of <InlineMath math="4\text{ ft}" />. Water fills
                                            the tank so that its height increases at <InlineMath math="3\text{ ft/min}" />.
                                            Find the rate at which the volume increases.
                                        </>
                                    ),
                                    solution: <InlineMath math="48\pi\text{ ft}^3/\text{min}" />
                                },
                                {
                                    prompt: (
                                        <>
                                            A spherical balloon has a radius of <InlineMath math="6\text{ cm}" /> and is expanding
                                            at <InlineMath math="0.5\text{ cm/min}" />.
                                            Find the rate at which its surface area increases.
                                        </>
                                    ),
                                    solution: <InlineMath math="24\pi\text{ cm}^2/\text{min}" />
                                },
                                {
                                    prompt: (
                                        <>
                                            A plane flies horizontally at an altitude of <InlineMath math="4" /> miles at <InlineMath math="300\text{ mph}" />.
                                            Find the rate at which its distance from a radar
                                            station increases when it is <InlineMath math="5" /> miles away.
                                        </>
                                    ),
                                    solution: <InlineMath math="180\text{ mph}" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Two cars leave the same point. One travels east at <InlineMath math="30\text{ mph}" /> and the other
                                            travels north at <InlineMath math="40\text{ mph}" />.
                                            Find the rate at which the distance between them
                                            increases after 3 hours.
                                        </>
                                    ),
                                    solution: <InlineMath math="50\text{ mph}" />
                                }
                            ]}
                        />
                    </div>
                </section>

                {/* SECTION 5: LINEAR APPROXIMATIONS */}
                <section id="section5" className="mt-2">
                    <h2>Linear Approximations &amp; Differentials</h2>

                    <div id="section5-1" className="mx-5 mt-4">
                        <h3>Linear Approximations</h3>
                        <p>
                            A differentiable function can be approximated
                            near a known input using its tangent line.
                            Choose a nearby input a with an easy function
                            value.
                        </p>

                        <BoxedMath
                            className="scroll-math"
                            math="L(x)=f(a)+f'(a)(x-a)"
                        />

                        <h4>Example 1:</h4>
                        <p>Find the Linear Approximation for <ScrollMath math="f(x)=\sqrt[3]{1+x} \text{ at } x=0 " /></p>

                        <ScrollMath display math="f'(x)=\frac13(1+x)^{\displaystyle -\frac23}" /><br/>
                        <ScrollMath display math="f(0)=1, \quad f'(0)=\frac13(1)^{\displaystyle -\frac23} = \frac13" /><br/>
                        <ScrollMath display math="L(x) = 1 + \frac13x" />

                        <p>Find the approximation for <ScrollMath math="\sqrt[3]{0.95}" /> using the linear approximation we just computed.</p>

                        <ScrollMath display math="0.95 = 1 + x \rightarrow x = -0.05" /><br/>
                        <BoxedMath className="scroll-math" math="L(-0.05) = 1 + \frac13(-0.05) \approx 0.983" /><br/>

                        <div className="alert alert-light border mt-3 d-inline-block mw-100 overflow-auto">
                            <p><ScrollMath display math="f(x)=\sqrt[3]{1+x}=\sqrt[3]{0.95}" /></p>
                        </div>

                        <h4>Example 2:</h4>
                        <p>
                            Find <ScrollMath math="dy" /> when <ScrollMath math="x=0, \quad dx=0.04" /> for the
                            function <ScrollMath math="f(x)=\sqrt{4+5x}" />.
                        </p>

                        <ScrollMath math="dy=y'dx" /> or <ScrollMath math="dy = f'(x)dx" /><br/>
                        <ScrollMath display math="dy=\frac12(4+5x)^{\displaystyle -\frac12}dx" /><br/>

                        <p>Remember to apply chain-rule against <b>4+5x</b> :</p>
                        <ScrollMath display math="dy=\frac12(4+5x)^{\displaystyle -\frac12} \cdot 5 dx" /><br/>
                        
                        <ScrollMath display math="dy=\frac52(4+5(0))^{\displaystyle -\frac12} \cdot 0.04" /><br/>
                        <BoxedMath className="scroll-math" math="\displaystyle dy=\frac52(4)^{\displaystyle -\frac12} \cdot 0.04 = 0.05" /><br/>
                    </div>

                    <div className="mx-5 mt-4">
                        <h3>Practice Problems</h3>

                        <PracticeSection
                            id="derivatives-practice-5"
                            problems={[
                                {
                                    prompt: (
                                        <>
                                            Find the linear approximation of
                                            <InlineMath math="f(x)=\sqrt{4+x}" /> at
                                            <InlineMath math="a=0" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="L(x)=2+\frac14x" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Use a linear approximation to estimate
                                            <InlineMath math="\sqrt{4.1}" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="L(0.1)=2.025" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Find the linear approximation of
                                            <InlineMath math="f(x)=\sqrt[3]{8+x}" /> at
                                            <InlineMath math="a=0" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="L(x)=2+\frac{1}{12}x" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Use a linear approximation to estimate
                                            <InlineMath math="\sqrt[3]{8.2}" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="L(0.2)\approx2.0167" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Find <InlineMath math="dy" /> when
                                            <InlineMath math="x=1" /> and
                                            <InlineMath math="dx=0.1" /> for
                                            <InlineMath math="f(x)=\sqrt{x^2+3}" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="dy=0.05" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Find <InlineMath math="dy" /> when
                                            <InlineMath math="x=0" /> and
                                            <InlineMath math="dx=0.02" /> for
                                            <InlineMath math="f(x)=(9+2x)^{1/2}" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="dy=\frac{1}{30}" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Find <InlineMath math="dy" /> when
                                            <InlineMath math="x=2" /> and
                                            <InlineMath math="dx=0.05" /> for
                                            <InlineMath math="f(x)=x^3+2x" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="dy=0.7" />
                                },
                                {
                                    prompt: (
                                        <>
                                            Find <InlineMath math="dy" /> when
                                            <InlineMath math="x=1" /> and
                                            <InlineMath math="dx=-0.04" /> for
                                            <InlineMath math="f(x)=\sqrt[3]{x+7}" />.
                                        </>
                                    ),
                                    solution: <InlineMath math="dy=-\frac{0.04}{12}" />
                                }
                            ]}
                        />
                    </div>
                </section>

            </div>
        </>
    );
}
