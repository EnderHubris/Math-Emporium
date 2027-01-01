import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Fundamental Identities",
        subsections: [
            { id: "section1-1", title: "Reciprocal and Quotient Identities" },
            { id: "section1-2", title: "Pythagorean Identities" },
            { id: "section1-3", title: "Cofunction Identities" },
            { id: "section1-4", title: "Odd and Even Identities" },
        ],
    },
    {
        id: "section2",
        title: "Proving Trigonometric Identities",
        subsections: [
            { id: "section2-1", title: "Algebraic Identities" },
            { id: "section2-2", title: "Proving Trigonometric Identities" },
            { id: "section2-3", title: "Difference of Squares" },
        ],
    },
    {
        id: "section3",
        title: "Sum and Difference Identities",
        subsections: [
            { id: "section3-1", title: "Sum and Difference Formulas" },
            { id: "section3-2", title: "Evaluating Trigonometric Expressions" },
        ],
    },
    {
        id: "section4",
        title: "Multiple-Angle Identities",
        subsections: [
            { id: "section4-1", title: "Double-Angle Identities" },
            { id: "section4-2", title: "Power-Reducing Identities" },
            { id: "section4-3", title: "Half-Angle Identities" },
        ],
    },
    {
        id: "section5",
        title: "The Law of Sines",
        subsections: [
            { id: "section5-1", title: "The Law of Sines" },
            { id: "section5-2", title: "The Ambiguous Case (SSA)" },
        ],
    },
    {
        id: "section6",
        title: "The Law of Cosines",
        subsections: [
            { id: "section6-1", title: "The Law of Cosines" },
            { id: "section6-2", title: "Area of a Triangle" },
            { id: "section6-3", title: "Heron's Formula" },
            { id: "section6-4", title: "Solving SSS Triangles" },
        ],
    },
];

export default function AnalyticTrigFuncs() {
    return (
        <>
            <h1>Analytic Trigonometry</h1>
            <p className="text-muted">
                In this section we will study important trigonometric identities
                and use them to simplify expressions, solve equations, and
                work with non-right triangles.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* SECTION 1 */}
                <section id="section1" className="mt-2">
                    <h2>Fundamental Identities</h2>

                    <p>
                        Trigonometric identities are equations involving
                        trigonometric functions that are true for every value
                        where both sides are defined. They allow us to rewrite
                        and simplify trigonometric expressions.
                    </p>

                    <div id="section1-1" className="mx-5">
                        <h3>Reciprocal and Quotient Identities</h3>

                        <p>
                            The reciprocal identities express each
                            trigonometric function in terms of its reciprocal.
                            The quotient identities express tangent and
                            cotangent using sine and cosine.
                        </p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Reciprocal Identities</th>
                                        <th>Quotient Identities</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><ScrollMath math="\displaystyle \sin x = \frac{1}{\csc x}" /></td><td><ScrollMath math="\displaystyle \tan x = \frac{\sin x}{\cos x}" /></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\displaystyle \cos x = \frac{1}{\sec x}" /></td><td><ScrollMath math="\displaystyle \cot x = \frac{\cos x}{\sin x}" /></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\displaystyle \tan x = \frac{1}{\cot x}" /></td><td></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\displaystyle \csc x = \frac{1}{\sin x}" /></td><td></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\displaystyle \sec x = \frac{1}{\cos x}" /></td><td></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\displaystyle \cot x = \frac{1}{\tan x}" /></td><td></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            These identities can be used to find other
                            trigonometric functions when only one function
                            is known.
                        </p>

                        <p>
                            <strong>Example:</strong> If <InlineMath math="\displaystyle \sin x = \frac{3}{5}" /> and <InlineMath math="x" /> is
                            in Quadrant II, find the other five trigonometric functions.
                        </p>

                        <ScrollMath math="\cos^2 x = 1-\sin^2 x" display /><br />
                        <ScrollMath math="\cos^2 x = 1-\left(\frac{3}{5}\right)^2 = \frac{16}{25}" display /><br />
                        <ScrollMath math="\cos x = -\frac{4}{5}" display /><br />

                        <p>
                            Cosine is negative in Quadrant II. We can now use
                            the reciprocal and quotient identities.
                        </p>

                        <ScrollMath math="\tan x = \frac{3/5}{-4/5}=-\frac{3}{4}" display /><br />
                        <ScrollMath math="\csc x=\frac{5}{3},\qquad \sec x=-\frac{5}{4},\qquad \cot x=-\frac{4}{3}" display /><br />
                    </div>

                    <div id="section1-2" className="mx-5 mt-4">
                        <h3>Pythagorean Identities</h3>

                        <p>
                            The Pythagorean identities come from the equation
                            of the unit circle. They allow us to replace
                            squared trigonometric functions with other
                            trigonometric expressions.
                        </p>

                        <ul>
                            <li>
                                <ScrollMath math="\sin^2 x+\cos^2 x=1" display /><br />
                            </li>
                            <li>
                                <ScrollMath math="1+\tan^2 x=\sec^2 x" display /><br />
                            </li>
                            <li>
                                <ScrollMath math="1+\cot^2 x=\csc^2 x" display /><br />
                            </li>
                        </ul>

                        <p>
                            The first identity is the most commonly used.
                            It can be rearranged to isolate either sine
                            or cosine.
                        </p>

                        <ul>
                            <li>
                                <ScrollMath math="\sin^2 x=1-\cos^2 x" display /><br />
                            </li>
                            <li>
                                <ScrollMath math="\cos^2 x=1-\sin^2 x" display /><br />
                            </li>
                        </ul>

                        <p>
                            <strong>Example:</strong> Simplify the expression <InlineMath math="1-\sin^2 x" />.
                        </p>

                        <ScrollMath math="1-\sin^2 x=\cos^2 x" display /><br />
                    </div>

                    <div id="section1-3" className="mx-5 mt-4">
                        <h3>Cofunction Identities</h3>

                        <p>
                            Cofunction identities relate trigonometric
                            functions of complementary angles. Two angles
                            are complementary when their sum is <InlineMath math="\displaystyle \frac{\pi}{2}" /> or 90°.
                        </p>

                        <ul>
                            <li>
                                <ScrollMath math="\sin\left(\frac{\pi}{2}-x\right)=\cos x" display /><br />
                            </li>

                            <li>
                                <ScrollMath math="\cos\left(\frac{\pi}{2}-x\right)=\sin x" display /><br />
                            </li>
                            
                            <li>
                                <ScrollMath math="\tan\left(\frac{\pi}{2}-x\right)=\cot x" display /><br />
                            </li>
                            
                            <li>
                                <ScrollMath math="\cot\left(\frac{\pi}{2}-x\right)=\tan x" display /><br />
                            </li>
                            
                            <li>
                                <ScrollMath math="\sec\left(\frac{\pi}{2}-x\right)=\csc x" display /><br />
                            </li>
                            
                            <li>
                                <ScrollMath math="\csc\left(\frac{\pi}{2}-x\right)=\sec x" display /><br />
                            </li>
                        </ul>

                        <p>
                            For example, the sine of an angle is equal to
                            the cosine of its complementary angle.
                        </p>
                    </div>

                    <div id="section1-4" className="mx-5 mt-4">
                        <h3>Odd and Even Identities</h3>

                        <p>
                            Trigonometric functions can also be classified
                            as odd or even functions.
                        </p>

                        <ul>
                            <li>
                                An even function satisfies <InlineMath math="f(-x)=f(x)" />.
                            </li>
                            <li>
                                An odd function satisfies <InlineMath math="f(-x)=-f(x)" />.
                            </li>
                        </ul>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Odd Functions</th>
                                        <th>Even Functions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><ScrollMath math="\sin(-x)=-\sin x" /></td>
                                        <td><ScrollMath math="\cos(-x)=\cos x" /></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\tan(-x)=-\tan x" /></td>
                                        <td><ScrollMath math="\sec(-x)=\sec x" /></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\csc(-x)=-\csc x" /></td>
                                        <td></td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="\cot(-x)=-\cot x" /></td>
                                        <td></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            These identities are especially useful when
                            simplifying expressions containing negative
                            angles.
                        </p>
                    </div>

                    <PracticeSection
                        id="trig-fundamental-identities-practice"
                        problems={[
                            {
                                prompt: <>Given <InlineMath math="\displaystyle \sin x=-\frac{5}{13}" /> and <InlineMath math="x" /> is in Quadrant III, find the other five trigonometric functions.</>,
                                solution: <>
                                    <ScrollMath math="\cos^2 x=1-\left(-\frac{5}{13}\right)^2=\frac{144}{169}" display />
                                    <ScrollMath math="\cos x=-\frac{12}{13}" display />
                                    <p>Since <InlineMath math="x" /> is in Quadrant III, both sine and cosine are negative.</p>
                                    <BoxedMath math="\displaystyle \tan x=\frac{5}{12},\quad \csc x=-\frac{13}{5},\quad \sec x=-\frac{13}{12},\quad \cot x=\frac{12}{5}" />
                                </>,
                            },
                            {
                                prompt: <>Given <InlineMath math="\displaystyle \tan x=\frac{3}{4}" /> and <InlineMath math="x" /> is in Quadrant I, find <InlineMath math="\sin x" /> and <InlineMath math="\cos x" />.</>,
                                solution: <>
                                    <ScrollMath math="1+\tan^2 x=\sec^2 x" display />
                                    <ScrollMath math="1+\frac{9}{16}=\frac{25}{16}" display />
                                    <ScrollMath math="\sec x=\frac{5}{4}" display />
                                    <BoxedMath math="\displaystyle \sin x=\frac{3}{5},\qquad \cos x=\frac{4}{5}" />
                                </>,
                            },
                            {
                                prompt: <>Evaluate <InlineMath math="\sec^2 x-\tan^2 x" />.</>,
                                solution: <>
                                    <ScrollMath math="1+\tan^2 x=\sec^2 x" display />
                                    <BoxedMath math="\sec^2 x-\tan^2 x=1" />
                                </>,
                            },
                            {
                                prompt: <>Simplify <InlineMath math="\displaystyle \frac{1-\cos^2 x}{\sin x}" />.</>,
                                solution: <>
                                    <ScrollMath math="\displaystyle \frac{1-\cos^2 x}{\sin x}=\frac{\sin^2 x}{\sin x}" display />
                                    <BoxedMath math="\sin x" />
                                </>,
                            },
                            {
                                prompt: <>Rewrite <InlineMath math="\tan x" /> using only sine and cosine.</>,
                                solution: <>
                                    <BoxedMath math="\displaystyle \frac{\sin x}{\cos x}" />
                                </>,
                            },
                            {
                                prompt: <>Simplify <InlineMath math="\displaystyle \frac{1}{\sin x}+\frac{1}{\cos x}" /> into a single fraction.</>,
                                solution: <>
                                    <ScrollMath math="\frac{1}{\sin x}+\frac{1}{\cos x}" display />
                                    <ScrollMath math="=\frac{\cos x+\sin x}{\sin x\cos x}" display />
                                    <BoxedMath math="\displaystyle \frac{\sin x+\cos x}{\sin x\cos x}" />
                                </>,
                            },
                            {
                                prompt: <>Write <InlineMath math="\sin^2 x-\cos^2 x" /> in factored form.</>,
                                solution: <>
                                    <ScrollMath math="\sin^2 x-\cos^2 x=(\sin x-\cos x)(\sin x+\cos x)" display />
                                    <BoxedMath math="(\sin x-\cos x)(\sin x+\cos x)" />
                                </>,
                            },
                            {
                                prompt: <>Rewrite <InlineMath math="\sin^2 x+\sin x\cos x" /> in factored form.</>,
                                solution: <>
                                    <ScrollMath math="\sin^2 x+\sin x\cos x=\sin x(\sin x+\cos x)" display />
                                    <BoxedMath math="\sin x(\sin x+\cos x)" />
                                </>,
                            },
                            {
                                prompt: <>Rewrite <InlineMath math="\displaystyle \frac{\sin^2 x-\cos^2 x}{\sin x+\cos x}" /> as a single trigonometric function or expression.</>,
                                solution: <>
                                    <ScrollMath math="\frac{(\sin x-\cos x)(\sin x+\cos x)}{\sin x+\cos x}" display />
                                    <BoxedMath math="\sin x-\cos x" />
                                </>,
                            },
                            {
                                prompt: <>Solve <InlineMath math="2\sin^2 x-1=0" /> for <InlineMath math="0\leq x<2\pi" /> without a calculator.</>,
                                solution: <>
                                    <ScrollMath math="2\sin^2 x=1" display />
                                    <ScrollMath math="\sin^2 x=\frac{1}{2}" display />
                                    <ScrollMath math="\sin x=\pm\frac{\sqrt{2}}{2}" display />
                                    <p>These values occur at the following angles:</p>
                                    <BoxedMath math="\displaystyle x=\frac{\pi}{4},\frac{3\pi}{4},\frac{5\pi}{4},\frac{7\pi}{4}" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 2 */}
                <section id="section2" className="mt-2">
                    <h2>Proving Trigonometric Identities</h2>

                    <p>
                        Proving an identity means showing that two expressions
                        are equivalent. Unlike solving an equation, we do not
                        need to find a particular value of <InlineMath math="x" />.
                        Instead, we transform one side until it matches the
                        other side.
                    </p>

                    <div id="section2-1" className="mx-5">
                        <h3>Algebraic Identities</h3>

                        <p>
                            Before working with trigonometric identities,
                            it is helpful to remember that ordinary algebraic
                            rules can be used to simplify expressions.
                        </p>

                        <p><strong>Example:</strong> Prove the following identity.</p>
                        <ScrollMath math="\frac{x^2-9}{x-3}=x+3,\qquad x\ne 3" display />

                        <ScrollMath math="\frac{x^2-9}{x-3}" display />
                        <ScrollMath math="=\frac{(x-3)(x+3)}{x-3}" display />
                        <BoxedMath math="=x+3" />

                        <p>
                            We factored the numerator and canceled the common
                            factor. Notice that the original denominator
                            cannot equal zero.
                        </p>
                    </div>

                    <div id="section2-2" className="mx-5 mt-4">
                        <h3>Proving Trigonometric Identities</h3>

                        <p>
                            A useful strategy is to begin with the more
                            complicated side of the identity. Then use
                            reciprocal, quotient, and Pythagorean identities
                            to rewrite the expression.
                        </p>

                        <p><strong>Example:</strong> Prove that</p>
                        <ScrollMath math="\tan x+\cot x=\sec x\csc x" display />

                        <p>Start with the left-hand side.</p>
                        <ScrollMath math="\tan x+\cot x" display />
                        <ScrollMath math="=\frac{\sin x}{\cos x}+\frac{\cos x}{\sin x}" display />
                        <ScrollMath math="=\frac{\sin^2 x+\cos^2 x}{\sin x\cos x}" display />
                        <ScrollMath math="=\frac{1}{\sin x\cos x}" display />
                        <BoxedMath math="=\sec x\csc x" />

                        <p>
                            Since the left-hand side simplifies to the
                            right-hand side, the identity is proven.
                        </p>
                    </div>

                    <div id="section2-3" className="mx-5 mt-4">
                        <h3>Difference of Squares</h3>

                        <p>
                            The difference of squares is an algebraic
                            factoring pattern that is especially useful
                            when proving trigonometric identities.
                        </p>

                        <ScrollMath math="a^2-b^2=(a-b)(a+b)" display />

                        <p>
                            For example, using the Pythagorean identity:
                        </p>

                        <ScrollMath math="1-\sin^2 x" display />
                        <ScrollMath math="=(1-\sin x)(1+\sin x)" display />

                        <p>
                            We can also use this pattern when an expression
                            contains two squared trigonometric functions.
                        </p>

                        <ScrollMath math="\sec^2 x-1" display />
                        <ScrollMath math="=(\sec x-1)(\sec x+1)" display />
                    </div>

                    <PracticeSection
                        id="trig-proving-identities-practice"
                        problems={[
                            {
                                prompt: <>Show that <InlineMath math="\displaystyle \frac{x^2-16}{x-4}=x+4" /> for <InlineMath math="x\ne4" />.</>,
                                solution: <>
                                    <ScrollMath math="\frac{x^2-16}{x-4}=\frac{(x-4)(x+4)}{x-4}" display />
                                    <BoxedMath math="=x+4" />
                                </>,
                            },
                            {
                                prompt: <>Prove the identity <InlineMath math="\displaystyle \tan x+\cot x=\sec x\csc x" />.</>,
                                solution: <>
                                    <ScrollMath math="\tan x+\cot x=\frac{\sin x}{\cos x}+\frac{\cos x}{\sin x}" display />
                                    <ScrollMath math="=\frac{\sin^2 x+\cos^2 x}{\sin x\cos x}" display />
                                    <ScrollMath math="=\frac{1}{\sin x\cos x}" display />
                                    <BoxedMath math="=\sec x\csc x" />
                                </>,
                            },
                            {
                                prompt: <>Prove that <InlineMath math="\displaystyle \frac{1-\cos^2 x}{\sin x}=\sin x" />.</>,
                                solution: <>
                                    <ScrollMath math="\frac{1-\cos^2 x}{\sin x}=\frac{\sin^2 x}{\sin x}" display />
                                    <BoxedMath math="=\sin x" />
                                </>,
                            },
                            {
                                prompt: <>Prove that <InlineMath math="\displaystyle \frac{\sec^2 x-1}{\tan x}=\tan x" />.</>,
                                solution: <>
                                    <ScrollMath math="\frac{\sec^2 x-1}{\tan x}=\frac{\tan^2 x}{\tan x}" display />
                                    <BoxedMath math="=\tan x" />
                                </>,
                            },
                            {
                                prompt: <>Factor <InlineMath math="\displaystyle \sin^2 x-\frac{1}{4}" /> using the difference of squares.</>,
                                solution: <>
                                    <ScrollMath math="\sin^2 x-\frac{1}{4}=\left(\sin x-\frac{1}{2}\right)\left(\sin x+\frac{1}{2}\right)" display />
                                    <BoxedMath math="\displaystyle \left(\sin x-\frac{1}{2}\right)\left(\sin x+\frac{1}{2}\right)" />
                                </>,
                            },
                            {
                                prompt: <>Prove that <InlineMath math="\displaystyle \frac{\csc^2 x-1}{\csc^2 x}=\cos^2 x" />.</>,
                                solution: <>
                                    <ScrollMath math="\frac{\csc^2 x-1}{\csc^2 x}=\frac{\cot^2 x}{\csc^2 x}" display />
                                    <ScrollMath math="=\frac{\cos^2 x/\sin^2 x}{1/\sin^2 x}" display />
                                    <BoxedMath math="=\cos^2 x" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 3 */}
                <section id="section3" className="mt-2">
                    <h2>Sum and Difference Identities</h2>

                    <p>
                        Sum and difference identities allow us to evaluate
                        trigonometric functions of angles that are added
                        or subtracted. They are especially useful for
                        finding exact values without a calculator.
                    </p>

                    <div id="section3-1" className="mx-5">
                        <h3>Sum and Difference Formulas</h3>

                        <h4>Overview of Law of Additivity</h4>
                        <div>
                            <ScrollMath math="f(u+v) = f(u) + f(v)" display />
                            <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                                <p>Keep note that this does not apply to: </p>
                                <ScrollMath math="\tan(u \pm v) \quad \cos(u \pm v) \quad \sin(u \pm v)" display />
                                <p>We will see these later.</p>
                            </div>
                            <ScrollMath math="(u+v)^2 = u^2+v^2" display />
                            <ScrollMath math="\sqrt{u+v} = \sqrt{u} + \sqrt{v}" display />
                        </div>

                        <p>
                            The following identities are used to expand
                            trigonometric expressions involving two angles.
                        </p>

                        <h4>Sine of a Sum or Difference</h4>
                        <ScrollMath math="\sin(a \pm b)=\sin a\cos b \pm \cos a\sin b" display />

                        <h4>Cosine of a Sum or Difference</h4>
                        <ScrollMath math="\cos(a \pm b)=\cos a\cos b \mp \sin a\sin b" display />

                        <h4>Tangent of a Sum or Difference</h4>
                        <ScrollMath math="\tan(a \pm b)=\frac{\sin(a \pm b)}{\cos(a \pm b)}" display />

                        <p>
                            Pay attention to the signs. The cosine formulas
                            use the opposite sign in the middle term compared
                            to the angle operation.
                        </p>
                    </div>

                    <div id="section3-2" className="mx-5 mt-4">
                        <h3>Evaluating Trigonometric Expressions</h3>

                        <p>
                            To evaluate a sum or difference, first identify
                            two familiar angles whose sum or difference
                            equals the given angle. Then substitute their
                            exact trigonometric values into the appropriate
                            identity.
                        </p>

                        <p>
                            <strong>Example:</strong> Find the exact value of <InlineMath math="\sin 75^\circ" />.
                        </p>

                        <ScrollMath math="\sin 75^\circ=\sin(45^\circ+30^\circ)" display />
                        <ScrollMath math="=\sin45^\circ\cos30^\circ+\cos45^\circ\sin30^\circ" display />
                        <ScrollMath math="=\frac{\sqrt{2}}{2}\cdot\frac{\sqrt{3}}{2}+\frac{\sqrt{2}}{2}\cdot\frac{1}{2}" display />
                        <BoxedMath math="\displaystyle \frac{\sqrt{6}+\sqrt{2}}{4}" />

                        <p>
                            <strong>Example:</strong> Find the exact value of <InlineMath math="\cos 15^\circ" />.
                        </p>

                        <ScrollMath math="\cos 15^\circ=\cos(45^\circ-30^\circ)" display />
                        <ScrollMath math="=\cos45^\circ\cos30^\circ+\sin45^\circ\sin30^\circ" display />
                        <BoxedMath math="\displaystyle \frac{\sqrt{6}+\sqrt{2}}{4}" />
                    </div>

                    <PracticeSection
                        id="trig-sum-difference-practice"
                        problems={[
                            {
                                prompt: <>Find the exact value of <InlineMath math="\sin 15^\circ" />.</>,
                                solution: <>
                                    <ScrollMath math="\sin(45^\circ-30^\circ)" display />
                                    <ScrollMath math="=\sin45^\circ\cos30^\circ-\cos45^\circ\sin30^\circ" display />
                                    <BoxedMath math="\displaystyle \frac{\sqrt{6}-\sqrt{2}}{4}" />
                                </>,
                            },
                            {
                                prompt: <>Find the exact value of <InlineMath math="\cos 75^\circ" />.</>,
                                solution: <>
                                    <ScrollMath math="\cos(45^\circ+30^\circ)" display />
                                    <ScrollMath math="=\cos45^\circ\cos30^\circ-\sin45^\circ\sin30^\circ" display />
                                    <BoxedMath math="\displaystyle \frac{\sqrt{6}-\sqrt{2}}{4}" />
                                </>,
                            },
                            {
                                prompt: <>Find the exact value of <InlineMath math="\tan 15^\circ" />.</>,
                                solution: <>
                                    <ScrollMath math="\tan(45^\circ-30^\circ)=\frac{1-\frac{1}{\sqrt{3}}}{1+\frac{1}{\sqrt{3}}}" display />
                                    <BoxedMath math="2-\sqrt{3}" />
                                </>,
                            },
                            {
                                prompt: <>Given <InlineMath math="\displaystyle \sin a=\frac{3}{5}" />, <InlineMath math="\displaystyle \cos a=\frac{4}{5}" />, <InlineMath math="\displaystyle \sin b=\frac{5}{13}" />,
                                and <InlineMath math="\displaystyle \cos b=\frac{12}{13}" />, find <InlineMath math="\sin(a+b)" />.</>,
                                solution: <>
                                    <ScrollMath math="\sin(a+b)=\sin a\cos b+\cos a\sin b" display />
                                    <ScrollMath math="=\frac{3}{5}\cdot\frac{12}{13}+\frac{4}{5}\cdot\frac{5}{13}" display />
                                    <BoxedMath math="\displaystyle \frac{56}{65}" />
                                </>,
                            },
                            {
                                prompt: <>Using the same values, find <InlineMath math="\cos(a-b)" />.</>,
                                solution: <>
                                    <ScrollMath math="\cos(a-b)=\cos a\cos b+\sin a\sin b" display />
                                    <ScrollMath math="=\frac{4}{5}\cdot\frac{12}{13}+\frac{3}{5}\cdot\frac{5}{13}" display />
                                    <BoxedMath math="\displaystyle \frac{63}{65}" />
                                </>,
                            },
                            {
                                prompt: <>Given <InlineMath math="\tan a=2" /> and <InlineMath math="\tan b=3" />, find <InlineMath math="\tan(a+b)" />.</>,
                                solution: <>
                                    <ScrollMath math="\tan(a+b)=\frac{\tan a+\tan b}{1-\tan a\tan b}" display />
                                    <ScrollMath math="=\frac{2+3}{1-(2)(3)} = " display />
                                    <BoxedMath math="-1" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 4 */}
                <section id="section4" className="mt-2">
                    <h2>Multiple-Angle Identities</h2>

                    <p>
                        Multiple-angle identities allow us to express
                        trigonometric functions of multiples of an angle
                        using functions of the original angle.
                    </p>

                    <div id="section4-1" className="mx-5">
                        <h3>Double-Angle Identities</h3>

                        <p>
                            Double-angle identities are special cases of
                            the sum identities where both angles are equal.
                        </p>

                        <h4>Sine</h4>
                        <ScrollMath math="\sin(2x)=2\sin x\cos x" display />

                        <h4>Cosine</h4>
                        <ScrollMath math="\cos(2x)=\cos^2 x-\sin^2 x" display />
                        <ScrollMath math="\cos(2x)=1-2\sin^2 x" display />
                        <ScrollMath math="\cos(2x)=2\cos^2 x-1" display />

                        <h4>Tangent</h4>
                        <ScrollMath math="\tan(2x)=\frac{2\tan x}{1-\tan^2 x}" display />

                        <p>
                            The cosine double-angle identity has three
                            equivalent forms. Choose the form that makes
                            the given expression easiest to simplify.
                        </p>

                        <p>
                            <strong>Example:</strong> If <InlineMath math="\displaystyle \sin x=\frac{3}{5}" /> and <InlineMath math="x" /> is in Quadrant I, find <InlineMath math="\cos(2x)" />.
                        </p>

                        <ScrollMath math="\cos(2x)=1-2\sin^2 x" display />
                        <ScrollMath math="=1-2\left(\frac{3}{5}\right)^2 = " display />
                        <BoxedMath math="\displaystyle \frac{7}{25}" />
                    </div>

                    <div id="section4-2" className="mx-5 mt-4">
                        <h3>Power-Reducing Identities</h3>

                        <p>
                            Power-reducing identities are used to rewrite
                            squared sine and cosine expressions without
                            using exponents.
                        </p>

                        <ScrollMath math="\sin^2 x=\frac{1-\cos(2x)}{2}" display />
                        <ScrollMath math="\cos^2 x=\frac{1+\cos(2x)}{2}" display />
                        <ScrollMath math="\tan^2 x=\frac{1-\cos(2x)}{1+\cos(2x)}" display />

                        <p>
                            These identities are useful when simplifying
                            expressions containing squared trigonometric
                            functions.
                        </p>

                        <p>
                            <strong>Example:</strong> Rewrite <InlineMath math="\sin^2 x" /> without a squared trigonometric function.
                        </p>

                        <BoxedMath math="\displaystyle \sin^2 x=\frac{1-\cos(2x)}{2}" />
                    </div>

                    <div id="section4-3" className="mx-5 mt-4">
                        <h3>Half-Angle Identities</h3>

                        <p>
                            Half-angle identities allow us to evaluate
                            trigonometric functions of half an angle.
                            They are derived from the double-angle
                            identities.
                        </p>

                        <ScrollMath math="\sin\left(\frac{x}{2}\right)=\pm\sqrt{\frac{1-\cos x}{2}}" display />
                        <ScrollMath math="\cos\left(\frac{x}{2}\right)=\pm\sqrt{\frac{1+\cos x}{2}}" display />
                        <ScrollMath math="\tan\left(\frac{x}{2}\right)=\pm\sqrt{\frac{1-\cos x}{1+\cos x}}" display />

                        <p>
                            The sign depends on the quadrant containing <InlineMath math="\displaystyle \frac{x}{2}" />. Always
                            determine the quadrant before choosing
                            positive or negative.
                        </p>

                        <p>
                            Tangent can also be written using sine and cosine:
                        </p>

                        <ScrollMath math="\tan\left(\frac{x}{2}\right)=\frac{\sin x}{1+\cos x}" display />
                        <ScrollMath math="\tan\left(\frac{x}{2}\right)=\frac{1-\cos x}{\sin x}" display />
                    </div>

                    <PracticeSection
                        id="trig-multiple-angle-practice"
                        problems={[
                            {
                                prompt: <>If <InlineMath math="\displaystyle \sin x=\frac{5}{13}" /> and <InlineMath math="x" /> is in Quadrant I, find <InlineMath math="\sin(2x)" /> and <InlineMath math="\cos(2x)" />.</>,
                                solution: <>
                                    <ScrollMath math="\cos x=\frac{12}{13}" display />
                                    <ScrollMath math="\sin(2x)=2\sin x\cos x=2\left(\frac{5}{13}\right)\left(\frac{12}{13}\right)" display />
                                    <ScrollMath math="\cos(2x)=1-2\sin^2 x=1-2\left(\frac{5}{13}\right)^2" display />
                                    <BoxedMath math="\displaystyle \sin(2x)=\frac{120}{169},\qquad \cos(2x)=\frac{119}{169}" />
                                </>,
                            },
                            {
                                prompt: <>If <InlineMath math="\displaystyle \tan x=\frac{1}{3}" />, find <InlineMath math="\tan(2x)" />.</>,
                                solution: <>
                                    <ScrollMath math="\tan(2x)=\frac{2\tan x}{1-\tan^2 x}" display />
                                    <ScrollMath math="=\frac{2/3}{1-1/9} = " display />
                                    <BoxedMath math="\displaystyle \frac{3}{4}" />
                                </>,
                            },
                            {
                                prompt: <>Rewrite <InlineMath math="\cos^2 x" /> using a power-reducing identity.</>,
                                solution: <>
                                    <BoxedMath math="\displaystyle \frac{1+\cos(2x)}{2}" />
                                </>,
                            },
                            {
                                prompt: <>Rewrite <InlineMath math="1-2\sin^2 x" /> as a single trigonometric function.</>,
                                solution: <>
                                    <BoxedMath math="\cos(2x)" />
                                </>,
                            },
                            {
                                prompt: <>Find the exact value of <InlineMath math="\sin 22.5^\circ" />.</>,
                                solution: <>
                                    <ScrollMath math="\sin 22.5^\circ=\sin\left(\frac{45^\circ}{2}\right)" display />
                                    <ScrollMath math="=\sqrt{\frac{1-\cos45^\circ}{2}} = " display />
                                    <BoxedMath math="\displaystyle \frac{\sqrt{2-\sqrt{2}}}{2}" />
                                </>,
                            },
                            {
                                prompt: <>Find the exact value of <InlineMath math="\cos 15^\circ" /> using a half-angle identity.</>,
                                solution: <>
                                    <ScrollMath math="\cos15^\circ=\cos\left(\frac{30^\circ}{2}\right)" display />
                                    <ScrollMath math="=\sqrt{\frac{1+\cos30^\circ}{2}} = " display />
                                    <BoxedMath math="\displaystyle \frac{\sqrt{2+\sqrt{3}}}{2}" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 5 */}
                <section id="section5" className="mt-2">
                    <h2>The Law of Sines</h2>

                    <div id="section5-1" className="mx-5">
                        <h3>The Law of Sines</h3>

                        <p>
                            The Law of Sines is used to solve non-right
                            triangles when we know certain combinations
                            of sides and angles.
                        </p>

                        <p>
                            In a triangle, each lowercase side is opposite
                            its corresponding uppercase angle:
                        </p>

                        <ul>
                            <li><InlineMath math="a" /> is opposite angle <InlineMath math="A" />.</li>
                            <li><InlineMath math="b" /> is opposite angle <InlineMath math="B" />.</li>
                            <li><InlineMath math="c" /> is opposite angle <InlineMath math="C" />.</li>
                        </ul>

                        <ScrollMath math="\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}" display />

                        <p>
                            The Law of Sines is commonly used when we know:
                        </p>

                        <ul>
                            <li>Two angles and one side (AAS or ASA).</li>
                            <li>Two sides and an angle opposite one of them (SSA).</li>
                        </ul>

                        <p>
                            <strong>Example:</strong> Find side <InlineMath math="a" /> if <InlineMath math="A=30^\circ" />, <InlineMath math="B=60^\circ" />, and <InlineMath math="b=10" />.
                        </p>

                        <ScrollMath math="\frac{a}{\sin30^\circ}=\frac{10}{\sin60^\circ}" display />
                        <ScrollMath math="a=\frac{10\sin30^\circ}{\sin60^\circ}" display />
                        <BoxedMath math="\displaystyle a=\frac{10\sqrt{3}}{3}\approx5.77" />
                    </div>

                    <div id="section5-2" className="mx-5 mt-4">
                        <h3>The Ambiguous Case (SSA)</h3>

                        <p>
                            The ambiguous case occurs when we know two sides
                            and an angle that is not included between them
                            (SSA). Depending on the given measurements,
                            there may be zero, one, or two possible triangles.
                        </p>

                        <p>
                            This happens because the Law of Sines can produce
                            two possible angles with the same sine value:
                        </p>

                        <ScrollMath math="\sin\theta=\sin(180^\circ-\theta)" display />

                        <p>
                            When solving for an unknown angle using inverse
                            sine, remember to check whether its supplementary
                            angle also creates a valid triangle.
                        </p>

                        <p><strong>Example:</strong> Suppose
                            <InlineMath math="A=30^\circ" />, <InlineMath math="a=7" />,
                            and <InlineMath math="b=10" />. Find the possible
                            triangles.</p>

                        <ScrollMath math="\frac{\sin B}{10}=\frac{\sin30^\circ}{7}" display /><br />
                        <ScrollMath math="\sin B=\frac{10\sin30^\circ}{7}=\frac{5}{7}" display /><br />
                        <ScrollMath math="B_1=\sin^{-1}\left(\frac{5}{7}\right)\approx45.58^\circ" display /><br />
                        <ScrollMath math="B_2=180^\circ-45.58^\circ\approx134.42^\circ" display /><br />

                        <p>
                            Both angles are possible because each leaves
                            a positive angle for <InlineMath math="C" />.
                        </p>

                        <ScrollMath math="C_1=180^\circ-30^\circ-45.58^\circ\approx104.42^\circ" display /><br />
                        <ScrollMath math="C_2=180^\circ-30^\circ-134.42^\circ\approx15.58^\circ" display /><br />

                        <p>
                            Therefore, there are two possible triangles.
                        </p>
                    </div>

                    <PracticeSection
                        id="trig-law-of-sines-practice"
                        problems={[
                            {
                                prompt: <>In a triangle, <InlineMath math="A=40^\circ" />, <InlineMath math="B=65^\circ" />, and <InlineMath math="a=12" />. Find angle <InlineMath math="C" /> and side <InlineMath math="b" />.</>,
                                solution: <>
                                    <ScrollMath math="C=180^\circ-40^\circ-65^\circ=75^\circ" display /><br />
                                    <ScrollMath math="\frac{12}{\sin40^\circ}=\frac{b}{\sin65^\circ}" display /><br />
                                    <ScrollMath math="b=\frac{12\sin65^\circ}{\sin40^\circ}" display /><br />
                                    <BoxedMath math="C=75^\circ,\qquad b\approx16.92" />
                                </>,
                            },
                            {
                                prompt: <>In a triangle, <InlineMath math="A=50^\circ" />, <InlineMath math="a=8" />, and <InlineMath math="b=10" />. Determine whether there are zero, one, or two possible triangles.</>,
                                solution: <>
                                    <ScrollMath math="\sin B=\frac{10\sin50^\circ}{8}\approx0.9576" display /><br />
                                    <ScrollMath math="B_1\approx73.25^\circ" display /><br />
                                    <ScrollMath math="B_2\approx106.75^\circ" display /><br />
                                    <p>Both angles leave a positive angle for C.</p>
                                    <BoxedMath math="\text{Two possible triangles}" />
                                </>,
                            },
                            {
                                prompt: <>Given <InlineMath math="A=30^\circ" />, <InlineMath math="a=5" />, and <InlineMath math="b=12" />, determine how many triangles are possible.</>,
                                solution: <>
                                    <ScrollMath math="\sin B=\frac{12\sin30^\circ}{5}=1.2" display />
                                    <p>Since the sine of an angle cannot be greater than 1, no triangle is possible.</p>
                                    <BoxedMath math="\text{Zero triangles}" />
                                </>,
                            },
                            {
                                prompt: <>Given <InlineMath math="A=30^\circ" />, <InlineMath math="a=10" />, and <InlineMath math="b=12" />, find the possible values of angle <InlineMath math="B" />.</>,
                                solution: <>
                                    <ScrollMath math="\sin B=\frac{12\sin30^\circ}{10}=0.6" display /><br />
                                    <ScrollMath math="B_1=\sin^{-1}(0.6)\approx36.87^\circ" display /><br />
                                    <ScrollMath math="B_2=180^\circ-36.87^\circ\approx143.13^\circ" display /><br />
                                    <BoxedMath math="B\approx36.87^\circ\text{ or }143.13^\circ" />
                                </>,
                            },
                            {
                                prompt: <>A triangle has <InlineMath math="A=45^\circ" />, <InlineMath math="C=70^\circ" />, and <InlineMath math="c=15" />. Find side <InlineMath math="a" />.</>,
                                solution: <>
                                    <ScrollMath math="\frac{a}{\sin45^\circ}=\frac{15}{\sin70^\circ}" display /><br />
                                    <ScrollMath math="a=\frac{15\sin45^\circ}{\sin70^\circ}" display /><br />
                                    <BoxedMath math="a\approx11.28" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 6 */}
                <section id="section6" className="mt-2">
                    <h2>The Law of Cosines</h2>

                    <div id="section6-1" className="mx-5">
                        <h3>The Law of Cosines</h3>

                        <p>
                            The Law of Cosines is used to solve non-right
                            triangles when we know either all three sides
                            (SSS) or two sides and their included angle (SAS).
                        </p>

                        <ScrollMath math="a^2=b^2+c^2-2bc\cos A" display /><br />
                        <ScrollMath math="b^2=a^2+c^2-2ac\cos B" display /><br />
                        <ScrollMath math="c^2=a^2+b^2-2ab\cos C" display /><br />

                        <p>
                            Notice that the angle in each formula is
                            opposite the side being solved for.
                        </p>

                        <p>
                            <strong>Example:</strong> Find side <InlineMath math="c" /> if <InlineMath math="a=7" />, <InlineMath math="b=10" />, and <InlineMath math="C=60^\circ" />.
                        </p>

                        <ScrollMath math="c^2=7^2+10^2-2(7)(10)\cos60^\circ" display /><br />
                        <ScrollMath math="c^2=49+100-140\left(\frac{1}{2}\right)" display /><br />
                        <ScrollMath math="c^2=79 = " display /><br />
                        <BoxedMath math="c=\sqrt{79}\approx8.89" />
                    </div>

                    <div id="section6-2" className="mx-5 mt-4">
                        <h3>Area of a Triangle</h3>

                        <p>
                            The area of a triangle can be found using two
                            sides and the included angle between them.
                        </p>

                        <ScrollMath math="\Delta \text{(Area)} = \frac12bc \sin{A} = \frac12ac \sin{B} = \frac12ab \sin{C}" display />

                        <p>
                            The angle <InlineMath math="C" /> must be between
                            the two known sides <InlineMath math="a" /> and
                            <InlineMath math="b" />.
                        </p>

                        <p><strong>Example:</strong> Find the area of a triangle
                            with sides 8 and 12 and an included angle of 30°.</p>

                        <ScrollMath math="\Delta=\frac{1}{2}(8)(12)\sin30^\circ" display /><br />
                        <ScrollMath math="\Delta=48\left(\frac{1}{2}\right) = " display /><br />
                        <BoxedMath math="24" />
                    </div>

                    <div id="section6-3" className="mx-5 mt-4">
                        <h3>Heron's Formula</h3>

                        <p>
                            Heron's formula is another way to find the area
                            of a triangle. Unlike the previous formula,
                            it only requires the lengths of all three sides.
                        </p>

                        <p>
                            First, calculate the semiperimeter <InlineMath math="s" />, which is half the perimeter of the triangle.
                        </p>

                        <ScrollMath math="s=\frac{a+b+c}{2}" display />

                        <p>Then substitute into Heron's formula:</p>

                        <ScrollMath math="\Delta=\sqrt{s(s-a)(s-b)(s-c)}" display />

                        <p><strong>Example:</strong> Find the area of a triangle
                            with side lengths 5, 6, and 7.</p>

                        <ScrollMath math="s=\frac{5+6+7}{2}=9" display /><br />
                        <ScrollMath math="\Delta=\sqrt{9(9-5)(9-6)(9-7)}" display /><br />
                        <ScrollMath math="\Delta=\sqrt{9(4)(3)(2)}" display /><br />
                        <BoxedMath math="\Delta=6\sqrt{6}\approx14.70" />
                    </div>

                    <div id="section6-4" className="mx-5 mt-4">
                        <h3>Solving SSS Triangles</h3>

                        <p>
                            When all three sides of a triangle are known,
                            we can use the Law of Cosines to find its angles.
                            This is called the SSS case.
                        </p>

                        <p>
                            Unlike SSA, SSS does not have an ambiguous case.
                            Three valid side lengths determine exactly one
                            triangle (up to its orientation).
                        </p>

                        <p>
                            To find an angle, rearrange the Law of Cosines.
                            For example:
                        </p>

                        <ScrollMath math="a^2=b^2+c^2-2bc\cos A" display /><br />
                        <ScrollMath math="\cos A=\frac{b^2+c^2-a^2}{2bc}" display /><br />
                        <ScrollMath math="A=\cos^{-1}\left(\frac{b^2+c^2-a^2}{2bc}\right)" display /><br />

                        <p><strong>Example:</strong> Find angle <InlineMath math="A" /> if
                            the sides of a triangle are <InlineMath math="a=7" />,
                            <InlineMath math="b=10" />, and <InlineMath math="c=12" />.</p>

                        <ScrollMath math="\cos A=\frac{10^2+12^2-7^2}{2(10)(12)}" display /><br />
                        <ScrollMath math="\cos A=\frac{195}{240}=\frac{13}{16}" display /><br />
                        <BoxedMath math="\displaystyle A=\cos^{-1}\left(\frac{13}{16}\right)\approx35.66^\circ" />

                        <p>
                            Once two angles are known, the third angle can
                            be found using the fact that the interior angles
                            of a triangle add to 180°.
                        </p>
                    </div>

                    <PracticeSection
                        id="trig-law-of-cosines-practice"
                        problems={[
                            {
                                prompt: <>Find side <InlineMath math="c" /> if <InlineMath math="a=9" />, <InlineMath math="b=12" />, and <InlineMath math="C=60^\circ" />.</>,
                                solution: <>
                                    <ScrollMath math="c^2=9^2+12^2-2(9)(12)\cos60^\circ" display /><br />
                                    <ScrollMath math="c^2=81+144-108=117" display /><br />
                                    <BoxedMath math="\displaystyle c=3\sqrt{13}\approx10.82" />
                                </>,
                            },
                            {
                                prompt: <>Find angle <InlineMath math="C" /> if <InlineMath math="a=5" />, <InlineMath math="b=7" />, and <InlineMath math="c=8" />.</>,
                                solution: <>
                                    <ScrollMath math="\cos C=\frac{5^2+7^2-8^2}{2(5)(7)}" display /><br />
                                    <ScrollMath math="\cos C=\frac{10}{70}=\frac{1}{7}" display /><br />
                                    <BoxedMath math="\displaystyle C=\cos^{-1}\left(\frac{1}{7}\right)\approx81.79^\circ" />
                                </>,
                            },
                            {
                                prompt: <>Find the area of a triangle with sides 10 and 14 and an included angle of 30°.</>,
                                solution: <>
                                    <ScrollMath math="K=\frac{1}{2}(10)(14)\sin30^\circ" display /><br />
                                    <ScrollMath math="K=70\left(\frac{1}{2}\right) =" display /><br />
                                    <BoxedMath math="35" />
                                </>,
                            },
                            {
                                prompt: <>Find the area of a triangle with side lengths 13, 14, and 15 using Heron's formula.</>,
                                solution: <>
                                    <ScrollMath math="s=\frac{13+14+15}{2}=21" display /><br />
                                    <ScrollMath math="K=\sqrt{21(21-13)(21-14)(21-15)}" display /><br />
                                    <ScrollMath math="K=\sqrt{21(8)(7)(6)} =" display /><br />
                                    <BoxedMath math="84" />
                                </>,
                            },
                            {
                                prompt: <>A triangle has sides 6, 8, and 10. Find its largest angle.</>,
                                solution: <>
                                    <p>The largest angle is opposite the longest side, 10.</p>
                                    <ScrollMath math="\cos C=\frac{6^2+8^2-10^2}{2(6)(8)}" display /><br />
                                    <ScrollMath math="\cos C=\frac{0}{96}=0 \quad" display /><br />
                                    <BoxedMath math="C=90^\circ" />
                                </>,
                            },
                            {
                                prompt: <>A triangle has sides 7, 10, and 12. Find all three angles to the nearest tenth of a degree.</>,
                                solution: <>
                                    <ScrollMath math="A=\cos^{-1}\left(\frac{10^2+12^2-7^2}{2(10)(12)}\right)\approx35.7^\circ" display /><br />
                                    <ScrollMath math="B=\cos^{-1}\left(\frac{7^2+12^2-10^2}{2(7)(12)}\right)\approx55.8^\circ" display /><br />
                                    <ScrollMath math="C=180^\circ-A-B\approx88.5^\circ" display /><br />
                                    <BoxedMath math="A\approx35.7^\circ,\quad B\approx55.8^\circ, C\approx88.5^\circ" />
                                </>,
                            },
                        ]}
                    />
                </section>

            </div>
        </>
    );
}