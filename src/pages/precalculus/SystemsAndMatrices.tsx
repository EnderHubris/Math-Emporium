import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";
import { Coordinates, Mafs, Plot } from "mafs";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Solving Systems of Two Equations",
        subsections: [
            { id: "section1-1", title: "Substitution Method" },
            { id: "section1-2", title: "Elimination Method" },
            { id: "section1-3", title: "Nonlinear Systems" },
            { id: "section1-4", title: "Special Cases: No Solution and Infinite Solutions" },
        ],
    },
    {
        id: "section2",
        title: "Matrix Algebra",
        subsections: [
            { id: "section2-1", title: "Introduction to Matrices" },
            { id: "section2-2", title: "Matrix Operations" },
            { id: "section2-3", title: "Identity and Inverse Matrices" },
            { id: "section2-4", title: "Determinants and Invertibility" },
            { id: "section2-5", title: "Properties of Matrices" },
        ],
    },
    {
        id: "section3",
        title: "Multivariable Linear Systems and Row Operations",
        subsections: [
            { id: "section3-1", title: "Triangular Form and Substitution" },
            { id: "section3-2", title: "Elementary Row Operations" },
            { id: "section3-3", title: "Gaussian Elimination" },
            { id: "section3-4", title: "Solving Systems with Inverse Matrices" },
        ],
    },
    {
        id: "section4",
        title: "Systems of Inequalities in Two Variables",
        subsections: [
            { id: "section4-1", title: "Graphing Linear Inequalities" },
            { id: "section4-2", title: "Systems of Inequalities" },
            { id: "section4-3", title: "Linear Programming" },
        ],
    },
];

export default function SystemsAndMatrices() {
    return (
        <>
            <h1>Systems and Matrices</h1>
            <p className="text-muted">
                In this section we will study systems of linear equations and
                inequalities, along with matrix operations and their
                applications to solving systems.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* SECTION 1 */}
                <section id="section1" className="mt-2">
                    <h2>Solving Systems of Two Equations</h2>

                    <p>
                        A system of equations is a collection of two or more
                        equations that share the same variables. A solution
                        to a system is an ordered pair that satisfies every
                        equation in the system.
                    </p>

                    <p>
                        For example, the solution to a system involving
                        <InlineMath math="x" /> and <InlineMath math="y" />
                        is an ordered pair <InlineMath math="(x,y)" />.
                        We can solve systems graphically or algebraically.
                    </p>

                    <div id="section1-1" className="mx-5">
                        <h3>Substitution Method</h3>

                        <p>
                            The substitution method involves solving one
                            equation for a variable and substituting that
                            expression into the other equation.
                        </p>

                        <p><strong>Example:</strong> Solve the system.</p>
                        <ScrollMath math="\begin{aligned} y&=x+1\\2x+y&=10 \end{aligned}" display />

                        <p>Substitute <InlineMath math="x+1" /> for <InlineMath math="y" />:</p>
                        <ScrollMath math="2x+(x+1)=10" display /><br/>
                        <ScrollMath math="3x+1=10" display /><br/>
                        <ScrollMath math="x=3" display />

                        <p>Substitute the result back into the first equation:</p>
                        <ScrollMath math="y=3+1=4" display />
                        <BoxedMath math="(x,y)=(3,4)" />

                        <p>
                            The ordered pair <InlineMath math="(3,4)" /> is
                            the solution because it satisfies both equations.
                        </p>
                    </div>

                    <div id="section1-2" className="mx-5 mt-4">
                        <h3>Elimination Method</h3>

                        <p>
                            The elimination method involves adding or
                            subtracting equations to eliminate one of the
                            variables. Sometimes we must multiply one or
                            both equations by a constant before combining them.
                        </p>

                        <p><strong>Example:</strong> Solve the system.</p>
                        <ScrollMath math="\begin{aligned} 2x+y&=11\\x-y&=1 \end{aligned}" display />

                        <p>Add the two equations to eliminate <InlineMath math="y" />:</p>
                        <ScrollMath math="\begin{aligned} 2x+y&=11\\x-y&=1 \\\hline 3x=12 \end{aligned}" display /><br/>

                        <ScrollMath math="x=4" display />

                        <p>Substitute into either original equation:</p>
                        <ScrollMath math="4-y=1\quad\Rightarrow\quad y=3" display />
                        <BoxedMath math="(x,y)=(4,3)" />
                    </div>

                    <div id="section1-3" className="mx-5 mt-4">
                        <h3>Nonlinear Systems</h3>

                        <p>
                            A system does not have to contain only linear
                            equations. A nonlinear system contains at least
                            one equation whose graph is not a straight line.
                        </p>

                        <p>
                            We can still use substitution or elimination
                            to solve many nonlinear systems algebraically.
                        </p>

                        <p><strong>Example:</strong> Solve the system.</p>
                        <ScrollMath math="\begin{aligned} y&=x^2\\y&=2x+3 \end{aligned}" display />

                        <p>Set the two expressions for <InlineMath math="y" /> equal:</p>
                        <ScrollMath math="x^2=2x+3" display />
                        <ScrollMath math="x^2-2x-3=0" display />
                        <ScrollMath math="(x-3)(x+1)=0" display />

                        <p>Therefore, <InlineMath math="x=3" /> or <InlineMath math="x=-1" />.</p>

                        <p>Substitute each value into <InlineMath math="y=2x+3" />:</p>
                        <ScrollMath math="x=3\Rightarrow y=9" display />
                        <ScrollMath math="x=-1\Rightarrow y=1" display />

                        <BoxedMath math="(3,9),\quad(-1,1)" />

                        <p>
                            A nonlinear system can have multiple solutions
                            because its graphs may intersect more than once.
                        </p>
                    </div>

                    <div id="section1-4" className="mx-5 mt-4">
                        <h3>Special Cases: No Solution and Infinite Solutions</h3>

                        <p>
                            A system of two linear equations can have one
                            solution, no solution, or infinitely many solutions.
                        </p>

                        <h4>No Solution</h4>
                        <p>
                            A system has no solution when the equations
                            represent parallel lines. The lines never
                            intersect.
                        </p>

                        <ScrollMath math="\begin{aligned} y&=2x+1\\y&=2x-3 \end{aligned}" display />

                        <p>
                            Both lines have the same slope but different
                            y-intercepts, so they never intersect.
                        </p>

                        <h4>Infinitely Many Solutions</h4>
                        <p>
                            A system has infinitely many solutions when
                            both equations represent the same line.
                        </p>

                        <ScrollMath math="\begin{aligned} 2x+2y&=8\\x+y&=4 \end{aligned}" display />

                        <p>
                            The first equation is simply twice the second
                            equation. Every point on the line satisfies
                            both equations.
                        </p>

                        <p>
                            When solving algebraically, these cases appear
                            as contradictions or identities:
                        </p>

                        <ul>
                            <li>
                                No solution: an impossible statement such
                                as <InlineMath math="0=5" />.
                            </li>
                            <li>
                                Infinitely many solutions: a statement that
                                is always true, such as <InlineMath math="0=0" />.
                            </li>
                        </ul>
                    </div>

                    <PracticeSection
                        id="systems-two-equations-practice"
                        problems={[
                            {
                                prompt: <>Solve using substitution: <InlineMath math="y=x+2" /> and <InlineMath math="2x+y=11" />.</>,
                                solution: <>
                                    <ScrollMath math="2x+(x+2)=11" display />
                                    <ScrollMath math="3x=9\Rightarrow x=3" display />
                                    <ScrollMath math="y=3+2=5" display />
                                    <BoxedMath math="(3,5)" />
                                </>,
                            },
                            {
                                prompt: <>Solve using substitution: <InlineMath math="x=2y+1" /> and <InlineMath math="x+y=10" />.</>,
                                solution: <>
                                    <ScrollMath math="2y+1+y=10" display />
                                    <ScrollMath math="3y=9\Rightarrow y=3" display />
                                    <ScrollMath math="x=2(3)+1=7" display />
                                    <BoxedMath math="(7,3)" />
                                </>,
                            },
                            {
                                prompt: <>Solve using elimination: <InlineMath math="3x+y=13" /> and <InlineMath math="x-y=3" />.</>,
                                solution: <>
                                    <ScrollMath math="\begin{aligned}3x+y&=13\\x-y&=3\\\hline4x&=16\end{aligned}" display />
                                    <ScrollMath math="x=4,\qquad 4-y=3\Rightarrow y=1" display />
                                    <BoxedMath math="(4,1)" />
                                </>,
                            },
                            {
                                prompt: <>Solve using elimination: <InlineMath math="2x+3y=12" /> and <InlineMath math="4x-3y=6" />.</>,
                                solution: <>
                                    <ScrollMath math="\begin{aligned}2x+3y&=12\\4x-3y&=6\\\hline6x&=18\end{aligned}" display />
                                    <ScrollMath math="x=3,\qquad 6+3y=12\Rightarrow y=2" display />
                                    <BoxedMath math="(3,2)" />
                                </>,
                            },
                            {
                                prompt: <>Solve the nonlinear system: <InlineMath math="y=x^2" /> and <InlineMath math="y=2x+3" />.</>,
                                solution: <>
                                    <ScrollMath math="x^2=2x+3" display />
                                    <ScrollMath math="(x-3)(x+1)=0" display />
                                    <p>The possible x-values are 3 and -1.</p>
                                    <BoxedMath math="(3,9),\quad(-1,1)" />
                                </>,
                            },
                            {
                                prompt: <>Solve the nonlinear system: <InlineMath math="y=x+1" /> and <InlineMath math="x^2+y^2=25" />.</>,
                                solution: <>
                                    <ScrollMath math="x^2+(x+1)^2=25" display />
                                    <ScrollMath math="2x^2+2x-24=0" display />
                                    <ScrollMath math="2(x+4)(x-3)=0" display />
                                    <p>Thus, <InlineMath math="x=-4" /> or <InlineMath math="x=3" />.</p>
                                    <BoxedMath math="(-4,-3),\quad(3,4)" />
                                </>,
                            },
                            {
                                prompt: <>Solve the nonlinear system: <InlineMath math="x^2+y^2=25" /> and <InlineMath math="y=x" />.</>,
                                solution: <>
                                    <ScrollMath math="x^2+x^2=25" display />
                                    <ScrollMath math="2x^2=25" display />
                                    <ScrollMath math="x=\pm\frac{5\sqrt{2}}{2}" display />
                                    <BoxedMath math="\displaystyle \left(\frac{5\sqrt{2}}{2},\frac{5\sqrt{2}}{2}\right),\quad\left(-\frac{5\sqrt{2}}{2},-\frac{5\sqrt{2}}{2}\right)" />
                                </>,
                            },
                            {
                                prompt: <>Determine whether the system has one solution, no solution, or infinitely many solutions: <InlineMath math="y=3x+2" /> and <InlineMath math="y=3x-4" />.</>,
                                solution: <>
                                    <p>Both lines have slope 3 but different y-intercepts.</p>
                                    <BoxedMath math="\text{No solution}" />
                                </>,
                            },
                            {
                                prompt: <>Determine whether the system has one solution, no solution, or infinitely many solutions: <InlineMath math="2x+4y=8" /> and <InlineMath math="x+2y=4" />.</>,
                                solution: <>
                                    <ScrollMath math="2(x+2y=4)\Rightarrow 2x+4y=8" display />
                                    <p>Both equations represent the same line.</p>
                                    <BoxedMath math="\text{Infinitely many solutions}" />
                                </>,
                            },
                            {
                                prompt: <>Solve the system: <InlineMath math="2x+4y=10" /> and <InlineMath math="x+2y=3" />. Identify the type of solution.</>,
                                solution: <>
                                    <ScrollMath math="2(x+2y=3)\Rightarrow 2x+4y=6" display />
                                    <p>This contradicts the first equation, which requires the same expression to equal 10.</p>
                                    <BoxedMath math="\text{No solution}" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 2 */}
                <section id="section2" className="mt-2">
                    <h2>Matrix Algebra</h2>

                    <p>
                        A matrix is a rectangular arrangement of numbers
                        organized into rows and columns. Matrices provide
                        a convenient way to organize information and
                        represent systems of linear equations.
                    </p>

                    <div id="section2-1" className="mx-5">
                        <h3>Introduction to Matrices</h3>

                        <p>
                            A matrix is usually represented by a capital
                            letter. Each number inside a matrix is called
                            an entry or element.
                        </p>

                        <ScrollMath math="A=\begin{bmatrix}2&-1&4\\0&3&5\end{bmatrix}" display />

                        <p>
                            The order of a matrix describes its dimensions:
                            the number of rows followed by the number
                            of columns.
                        </p>

                        <p>
                            The matrix above has 2 rows and 3 columns,
                            so its order is <InlineMath math="2\times3" />.
                        </p>

                        <p>
                            A matrix with the same number of rows and columns
                            is called a square matrix. For example<br/>
                            <InlineMath math="2\times2" /> or <InlineMath math="3\times3" /><br/>
                            matrix is square.
                        </p>
                    </div>

                    <div id="section2-2" className="mx-5 mt-4">
                        <h3>Matrix Operations</h3>

                        <h4>Addition and Subtraction</h4>
                        <p>
                            Two matrices can be added or subtracted only
                            when they have the same order. Corresponding
                            entries are added or subtracted.
                        </p>

                        <ScrollMath math="\begin{bmatrix}a&b\\c&d\end{bmatrix}+\begin{bmatrix}e&f\\g&h\end{bmatrix}=\begin{bmatrix}a+e&b+f\\c+g&d+h\end{bmatrix}" display />
                        For example
                        <ScrollMath math="\begin{bmatrix}1&2\\3&4\end{bmatrix}+\begin{bmatrix}5&6\\7&8\end{bmatrix}=\begin{bmatrix}6&8\\10&12\end{bmatrix}" display />

                        <h4>Scalar Multiplication</h4>
                        <p>
                            Scalar multiplication means multiplying every
                            entry in a matrix by the same number.
                        </p>

                        <ScrollMath math="3\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}3(a)&3(b)\\3(c)&3(d)\end{bmatrix}" display />
                        For example
                        <ScrollMath math="3\begin{bmatrix}1&-2\\4&0\end{bmatrix}=\begin{bmatrix}3&-6\\12&0\end{bmatrix}" display />

                        <h4>Matrix Multiplication</h4>
                        <p>
                            Matrix multiplication is performed by multiplying
                            rows of the first matrix by columns of the second.
                            The number of columns in the first matrix must
                            equal the number of rows in the second matrix.
                        </p>

                        <p>
                            For example, a <InlineMath math="2\times3" /> matrix
                            can be multiplied by a <InlineMath math="3\times2" />
                            matrix. The resulting matrix will have order
                            <InlineMath math="2\times2" />.
                        </p>

                        <ScrollMath math="\begin{bmatrix}1&2\\3&4\end{bmatrix}\begin{bmatrix}2&0\\1&3\end{bmatrix}=\begin{bmatrix}4&6\\10&12\end{bmatrix}" display />

                        <p>
                            Matrix multiplication is not generally
                            commutative. In other words, changing the
                            order of multiplication can change the result.
                        </p>
                    </div>

                    <div id="section2-3" className="mx-5 mt-4">
                        <h3>Identity and Inverse Matrices</h3>

                        <h4>Special Matrices</h4>
                        <div>
                            Zero matrix: <InlineMath math="\begin{bmatrix}0\end{bmatrix}" />, all elements are 0.
                        </div><br/>

                        <h4>Additive Identity</h4>
                        <p>
                            The additive identity is the zero matrix.
                            Adding it to a matrix does not change the
                            original matrix.
                        </p>

                        <ScrollMath math="A+0=A" display />

                        <h4>Additive Inverse</h4>
                        <p>
                            The additive inverse of a matrix is the matrix
                            containing the opposite of each entry.
                            Adding a matrix to its additive inverse
                            produces the zero matrix.
                        </p>

                        <ScrollMath math="A+(-A)=0" display />

                        <h4>Multiplicative Identity</h4>
                        <p>
                            The identity matrix is a square matrix with
                            ones along its main diagonal and zeros everywhere
                            else. Multiplying by an identity matrix does
                            not change a compatible matrix.
                        </p>

                        <ScrollMath math="I_2=\begin{bmatrix}1&0\\0&1\end{bmatrix}, \quad AI=IA=A" display />

                        <h4>Inverse Matrices</h4>
                        <p>
                            The inverse of a square matrix <InlineMath math="A" />, written <InlineMath math="A^{-1}" />, is a matrix that
                            produces the identity matrix when multiplied by <InlineMath math="A" />.
                        </p>

                        <ScrollMath math="AA^{-1}=A^{-1}A=I" display />

                        <p>
                            For a <InlineMath math="2\times2" /> matrix,
                            the inverse can be found using the following
                            formula, provided its determinant is not zero.
                        </p>

                        <ScrollMath math="A=\begin{bmatrix}a&b\\c&d\end{bmatrix}" display />
                        <ScrollMath math="A^{-1}=\frac{1}{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}" display />

                        <p><strong>Example:</strong> Find the inverse of</p>
                        <ScrollMath math="A=\begin{bmatrix}2&1\\1&1\end{bmatrix}" display />

                        <p>First calculate the determinant:</p>
                        <ScrollMath math="\det(A)=(2)(1)-(1)(1)=1" display />

                        <p>Since the determinant is not zero, an inverse exists.</p>
                        <ScrollMath math="A^{-1}=\begin{bmatrix}1&-1\\-1&2\end{bmatrix}" display />

                        <p>We can verify this by multiplying:</p>
                        <ScrollMath math="\begin{bmatrix}2&1\\1&1\end{bmatrix}\begin{bmatrix}1&-1\\-1&2\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}" display />
                    </div>

                    <div id="section2-4" className="mx-5 mt-4">
                        <h3>Determinants and Invertibility</h3>

                        <p>
                            The determinant is a number associated with
                            a square matrix. It can be used to determine
                            whether a matrix has an inverse.
                        </p>

                        <p>
                            For a <InlineMath math="2\times2" /> matrix,
                            the determinant is calculated as:
                        </p>

                        <ScrollMath math="A=\begin{bmatrix}a&b\\c&d\end{bmatrix}" display />
                        <ScrollMath math="\det(A)=ad-bc" display />

                        <p>
                            For a <InlineMath math="3\times3" /> matrix,
                            one common method is expansion along the
                            first row:
                        </p>

                        <ScrollMath math="\det(A)=a(ei-fh)-b(di-fg)+c(dh-eg)" display />

                        <h4>The Invertible Matrix Theorem</h4>

                        <p>
                            A square matrix has an inverse if and only if
                            its determinant is not zero.
                        </p>

                        <BoxedMath math="A^{-1}\text{ exists}\iff\det(A)\ne0" />

                        <p>
                            If the determinant equals zero, the matrix
                            is singular and has no inverse.
                        </p>

                        <p><strong>Example:</strong> Determine whether the
                            following matrix has an inverse.</p>

                        <ScrollMath math="A=\begin{bmatrix}2&4\\1&2\end{bmatrix}" display />
                        <ScrollMath math="\det(A)=(2)(2)-(4)(1)=0" display />

                        <BoxedMath math="\text{No inverse exists}" />

                        <p>
                            Since the determinant is zero, the matrix
                            cannot have an inverse.
                        </p>
                    </div>

                    <div id="section2-5" className="mx-5 mt-4">
                        <h3>Properties of Matrices</h3>

                        <p>
                            Matrix operations follow several familiar
                            algebraic properties, although some properties
                            behave differently from ordinary numbers.
                        </p>

                        <div className="table-responsive">
                            <table className="table table-bordered align-middle">
                                <thead>
                                    <tr>
                                        <th>Property</th>
                                        <th>Rule</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Addition is commutative</td>
                                        <td><ScrollMath math="A+B=B+A" /></td>
                                    </tr>
                                    <tr>
                                        <td>Addition is associative</td>
                                        <td><ScrollMath math="(A+B)+C=A+(B+C)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Multiplication is associative</td>
                                        <td><ScrollMath math="(AB)C=A(BC)" /></td>
                                    </tr>
                                    <tr>
                                        <td>Distributive property</td>
                                        <td><ScrollMath math="A(B+C)=AB+AC" /></td>
                                    </tr>
                                    <tr>
                                        <td>Identity property</td>
                                        <td><ScrollMath math="AI=IA=A" /></td>
                                    </tr>
                                    <tr>
                                        <td>Zero property</td>
                                        <td><ScrollMath math="A0=0A=0" /></td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            An important difference is that matrix
                            multiplication is generally not commutative:
                        </p>

                        <BoxedMath math="AB\ne BA\quad\text{in general}" />

                        <p>
                            Also, matrix addition and subtraction require
                            matrices of the same order, while matrix
                            multiplication requires the inner dimensions
                            to match.
                        </p>
                    </div>

                    <PracticeSection
                        id="matrix-algebra-practice"
                        problems={[
                            {
                                prompt: <>Determine the order of <InlineMath math="A=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}" />.</>,
                                solution: <>
                                    <p>The matrix has 2 rows and 3 columns.</p>
                                    <BoxedMath math="2\times3" />
                                </>,
                            },
                            {
                                prompt: <>Find <InlineMath math="A+B" /> if <InlineMath math="A=\begin{bmatrix}1&3\\2&4\end{bmatrix}" /> and <InlineMath math="B=\begin{bmatrix}5&-1\\0&2\end{bmatrix}" />.</>,
                                solution: <>
                                    <ScrollMath math="A+B=\begin{bmatrix}1+5&3-1\\2+0&4+2\end{bmatrix}" display />
                                    <BoxedMath math="\begin{bmatrix}6&2\\2&6\end{bmatrix}" />
                                </>,
                            },
                            {
                                prompt: <>Find <InlineMath math="A-B" /> for the matrices in the previous problem.</>,
                                solution: <>
                                    <ScrollMath math="A-B=\begin{bmatrix}1-5&3-(-1)\\2-0&4-2\end{bmatrix}" display />
                                    <BoxedMath math="\begin{bmatrix}-4&4\\2&2\end{bmatrix}" />
                                </>,
                            },
                            {
                                prompt: <>Calculate <InlineMath math="3A" /> if <InlineMath math="A=\begin{bmatrix}2&-1\\0&4\end{bmatrix}" />.</>,
                                solution: <>
                                    <ScrollMath math="3A=\begin{bmatrix}6&-3\\0&12\end{bmatrix}" display />
                                    <BoxedMath math="\begin{bmatrix}6&-3\\0&12\end{bmatrix}" />
                                </>,
                            },
                            {
                                prompt: <>Multiply <InlineMath math="AB" /> if <InlineMath math="A=\begin{bmatrix}1&2\\3&4\end{bmatrix}" /> and <InlineMath math="B=\begin{bmatrix}2&0\\1&3\end{bmatrix}" />.</>,
                                solution: <>
                                    <ScrollMath math="AB=\begin{bmatrix}1(2)+2(1)&1(0)+2(3)\\3(2)+4(1)&3(0)+4(3)\end{bmatrix}" display />
                                    <BoxedMath math="\begin{bmatrix}4&6\\10&12\end{bmatrix}" />
                                </>,
                            },
                            {
                                prompt: <>Find the additive inverse of <InlineMath math="A=\begin{bmatrix}3&-2\\5&1\end{bmatrix}" />.</>,
                                solution: <>
                                    <p>Change the sign of every entry.</p>
                                    <BoxedMath math="-A=\begin{bmatrix}-3&2\\-5&-1\end{bmatrix}" />
                                </>,
                            },
                            {
                                prompt: <>Find the determinant of <InlineMath math="A=\begin{bmatrix}4&2\\3&5\end{bmatrix}" />.</>,
                                solution: <>
                                    <ScrollMath math="\det(A)=4(5)-2(3)" display />
                                    <BoxedMath math="\det(A)=14" />
                                </>,
                            },
                            {
                                prompt: <>Determine whether <InlineMath math="A=\begin{bmatrix}2&6\\1&3\end{bmatrix}" /> has an inverse.</>,
                                solution: <>
                                    <ScrollMath math="\det(A)=2(3)-6(1)=0" display />
                                    <BoxedMath math="\text{No inverse exists}" />
                                </>,
                            },
                            {
                                prompt: <>Find the inverse of <InlineMath math="A=\begin{bmatrix}3&1\\2&1\end{bmatrix}" />, if it exists.</>,
                                solution: <>
                                    <ScrollMath math="\det(A)=3(1)-1(2)=1" display />
                                    <ScrollMath math="A^{-1}=\frac{1}{1}\begin{bmatrix}1&-1\\-2&3\end{bmatrix}" display />
                                    <BoxedMath math="A^{-1}=\begin{bmatrix}1&-1\\-2&3\end{bmatrix}" />
                                </>,
                            },
                            {
                                prompt: <>Verify that <InlineMath math="B=\begin{bmatrix}1&-2\\-1&3\end{bmatrix}" /> is the inverse of <InlineMath math="A=\begin{bmatrix}3&2\\1&1\end{bmatrix}" />.</>,
                                solution: <>
                                    <ScrollMath math="AB=\begin{bmatrix}3-2&-6+6\\1-1&-2+3\end{bmatrix}" display />
                                    <ScrollMath math="AB=\begin{bmatrix}1&0\\0&1\end{bmatrix}" display />
                                    <BoxedMath math="AB=I" />
                                </>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 3 */}
                <section id="section3" className="mt-2">
                    <h2>Multivariable Linear Systems and Row Operations</h2>

                    <div className="mx-5">
                        <p>
                            Systems of linear equations can contain three or more variables.
                            Instead of solving each equation individually, we can organize
                            the coefficients into a matrix and use <strong>row operations</strong> to simplify the system.
                        </p>

                        <div className="alert alert-light border d-inline-block mw-100 overflow-auto">
                            <p>
                                The notation for representing a specific row in a matrix is <ScrollMath math="R_n" /> where <ScrollMath math="n \in \mathbb{N} \text{ and } n > 0" /> this is
                                because row indexing starts at 1.
                            </p>
                        </div>

                        <h4>Augmented Matrices</h4>

                        <p>
                            An augmented matrix represents a system of equations using its
                            coefficients and constants. For example, consider:
                        </p>

                        <ScrollMath math="\begin{aligned}x+y+z&=6\\2x-y+z&=3\\x+2y-z&=2\end{aligned}" display />

                        <p>
                            Its augmented matrix is:
                        </p>

                        <ScrollMath math="\left[\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right]" display />

                        <p>
                            Each row represents an equation, each column represents a
                            variable, and the final column contains the constants.
                        </p>

                        <h4>Elementary Row Operations</h4>

                        <p>
                            There are three elementary row operations that allow us to
                            manipulate a matrix without changing the solution to its system.
                        </p>

                        <h5>1. Row Switching</h5>

                        <p>
                            We can switch the positions of any two rows. This is useful when
                            we want a different row to become our pivot row.
                        </p>

                        <ScrollMath math="R_1\leftrightarrow R_2" display />

                        <ScrollMath math="\left[\begin{array}{cc|c}1&2&5\\3&4&7\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}3&4&7\\1&2&5\end{array}\right]" display />

                        <h5>2. Row Multiplication</h5>

                        <p>
                            We can multiply every entry in a row by the same nonzero number.
                            This is useful when we want to make a pivot equal to 1.
                        </p>

                        <ScrollMath math="R_2\rightarrow 2R_2" display />

                        <ScrollMath math="\left[\begin{array}{cc|c}1&2&5\\3&4&7\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&2&5\\6&8&14\end{array}\right]" display />

                        <h5>3. Row Addition</h5>

                        <p>
                            We can add a multiple of one row to another row. This is especially
                            useful for eliminating entries below or above a pivot.
                        </p>

                        <ScrollMath math="R_2\rightarrow R_2-3R_1" display />

                        <ScrollMath math="\left[\begin{array}{cc|c}1&2&5\\3&4&7\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&2&5\\0&-2&-8\end{array}\right]" display />

                        <p>
                            First, multiply the first row by 3:
                        </p>

                        <ScrollMath math="3R_1=[3\quad 6\quad 15]" display />

                        <p>
                            Then subtract those values from the second row:
                        </p>

                        <ScrollMath math="\begin{aligned}3-3&=0\\4-6&=-2\\7-15&=-8\end{aligned}" display />

                        <p>
                            The resulting second row is <InlineMath math="[0\quad -2\quad -8]" />.
                        </p>

                        <p>
                            Remember that row addition changes only the target row. The row
                            being multiplied is not changed.
                        </p>

                        <p>
                            These operations allow us to simplify a matrix until the
                            solutions become easier to find.
                        </p>

                        <h4>Row Echelon Form (REF)</h4>

                        <p>
                            A matrix is in <strong>row echelon form</strong> when:
                        </p>

                        <ul>
                            <li>All rows containing only zeros are at the bottom.</li>
                            <li>
                                The first nonzero entry in each row (called a pivot) is
                                farther to the right than the pivot in the row above it.
                            </li>
                            <li>All entries below each pivot are zero.</li>
                        </ul>

                        <p>
                            For example, the following matrix is in REF:
                        </p>

                        <ScrollMath math="\left[\begin{array}{ccc|c}1&2&-1&4\\0&1&3&2\\0&0&1&5\end{array}\right]" display />

                        <p>
                            Notice how the pivots move to the right as we move down the
                            matrix. Every entry below a pivot is zero.
                        </p>

                        <p>
                            REF does not require the pivots to equal 1, although they
                            commonly do in examples.
                        </p>

                        <h4>Reduced Row Echelon Form (RREF)</h4>

                        <p>
                            A matrix is in <strong>reduced row echelon form</strong> when
                            it satisfies all the requirements of REF, with two additional
                            conditions:
                        </p>

                        <ul>
                            <li>Every pivot must equal 1.</li>
                            <li>
                                Each pivot must be the only nonzero entry in its column.
                            </li>
                        </ul>

                        <p>
                            For example, this matrix is in RREF:
                        </p>

                        <ScrollMath math="\left[\begin{array}{ccc|c}1&0&0&2\\0&1&0&-1\\0&0&1&3\end{array}\right]" display />

                        <p>
                            Since every pivot is 1 and is the only nonzero entry in its
                            column, the solution can be read directly:
                        </p>

                        <ScrollMath math="x=2, \text{ } y=-1, \text{ } z=3" display />

                        <p>
                            A matrix in RREF is also in REF, but a matrix in REF is not
                            necessarily in RREF.
                        </p>

                        <h4>Gaussian Elimination</h4>

                        <p>
                            <strong>Gaussian elimination</strong> is a method for solving
                            systems by using row operations to transform an augmented
                            matrix into REF. Once the matrix is in REF, we use
                            <strong> back-substitution</strong> to find the variables.
                        </p>

                        <p>Consider the system:</p>

                        <ScrollMath math="\begin{aligned}x+y+z&=6\\\\2x-y+z&=3\\\\x+2y-z&=2\end{aligned}" display />

                        <p>First, write the augmented matrix:</p>

                        <ScrollMath math="\left[\begin{array}{ccc|c}1&1&1&6\\2&-1&1&3\\1&2&-1&2\end{array}\right]" display />

                        <p>
                            Use the first row to eliminate the entries below the first pivot:
                        </p>

                        <ScrollMath math="\begin{aligned}R_2&\rightarrow R_2-2R_1\\R_3&\rightarrow R_3-R_1\end{aligned}" display />

                        <ScrollMath math="\left[\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&1&-2&-4\end{array}\right]" display />

                        <p>
                            Next, eliminate the entry below the second pivot:
                        </p>

                        <ScrollMath math="R_3\rightarrow 3R_3+R_2" display />

                        <ScrollMath math="\left[\begin{array}{ccc|c}1&1&1&6\\0&-3&-1&-9\\0&0&-7&-21\end{array}\right]" display />

                        <p>
                            The matrix is now in REF. We can solve the system using
                            back-substitution, starting with the bottom row:
                        </p>

                        <div>
                            <p>Solve each row, starting from the bottom and working upward.</p>

                            <h5>Step 1: Solve for z</h5>
                            <ScrollMath math="\begin{aligned}-7z&=-21\\z&=3\end{aligned}" display />

                            <h5>Step 2: Substitute z to solve for y</h5>
                            <ScrollMath math="\begin{aligned}-3y-z&=-9\\-3y-3&=-9\\-3y&=-6\\y&=2\end{aligned}" display />

                            <h5>Step 3: Substitute y and z to solve for x</h5>
                            <ScrollMath math="\begin{aligned}x+y+z&=6\\x+2+3&=6\\x&=1\end{aligned}" display />
                        </div>

                        <p>Therefore, the solution is:</p>

                        <BoxedMath math="(x,y,z)=(1,2,3)" />

                        <h4 className="mt-3">Gauss-Jordan Elimination</h4>

                        <p>
                            <strong>Gauss-Jordan elimination</strong> is similar to Gaussian
                            elimination, but it takes the process one step further.
                            Instead of stopping at REF, we continue performing row
                            operations until the matrix reaches RREF.
                        </p>

                        <p>
                            This means we eliminate entries both below and above each pivot.
                            Once the matrix is in RREF, the solutions can be read directly
                            without back-substitution.
                        </p>

                        <p>Consider the system:</p>

                        <ScrollMath math="\begin{aligned}x+y&=5\\\\2x-y&=1\end{aligned}" display />

                        <p>Write the augmented matrix:</p>

                        <ScrollMath math="\left[\begin{array}{cc|c}1&1&5\\2&-1&1\end{array}\right]" display />

                        <p>First, eliminate the entry below the first pivot:</p>

                        <ScrollMath math="R_2\rightarrow R_2-2R_1" display />

                        <ScrollMath math="\left[\begin{array}{cc|c}1&1&5\\0&-3&-9\end{array}\right]" display />

                        <p>
                            Make the second pivot equal to 1 by dividing the second row
                            by -3:
                        </p>

                        <ScrollMath math="R_2 \rightarrow -\frac{1}{3}R_2" display />

                        <ScrollMath math="\left[\begin{array}{cc|c}1&1&5\\0&1&3\end{array}\right]" display />

                        <p>
                            Finally, eliminate the entry above the second pivot:
                        </p>

                        <ScrollMath math="R_1 \rightarrow R_1-R_2" display />

                        <ScrollMath math="\left[\begin{array}{cc|c}1&0&2\\0&1&3\end{array}\right]" display />

                        <p>
                            The matrix is now in RREF, so we can read the solution directly:
                        </p>

                        <BoxedMath math="x=2,\qquad y=3" />

                        <p>
                            Both methods solve the same types of systems. The difference
                            is how far the matrix is simplified:
                        </p>

                        <table className="table table-bordered text-center">
                            <thead>
                                <tr>
                                    <th>Method</th>
                                    <th>Final Form</th>
                                    <th>How Solutions Are Found</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Gaussian Elimination</td>
                                    <td>REF</td>
                                    <td>Back-substitution</td>
                                </tr>
                                <tr>
                                    <td>Gauss-Jordan Elimination</td>
                                    <td>RREF</td>
                                    <td>Read solutions directly</td>
                                </tr>
                            </tbody>
                        </table>

                        <h4>Solving Systems Using Inverse Matrices</h4>

                        <p>
                            Another way to solve a square system of linear equations is
                            by using the inverse of its coefficient matrix.
                        </p>

                        <p>
                            A system can be written in matrix form as:
                        </p>

                        <ScrollMath math="AX=B" display />

                        <p>Where:</p>

                        <ul>
                            <li><InlineMath math="A" /> is the coefficient matrix.</li>
                            <li><InlineMath math="X" /> contains the variables.</li>
                            <li><InlineMath math="B" /> contains the constants.</li>
                        </ul>

                        <p>
                            If <InlineMath math="A" /> has an inverse, multiply both sides
                            by <InlineMath math="A^{-1}" />:
                        </p>

                        <ScrollMath math="\begin{aligned}A^{-1}AX&=A^{-1}B\\\\IX&=A^{-1}B\\\\X&=A^{-1}B\end{aligned}" display />

                        <p>For example, consider:</p>

                        <ScrollMath math="\begin{aligned}2x+y&=5\\\\x+y&=3\end{aligned}" display />

                        <p>Write the system in matrix form:</p>

                        <ScrollMath math="\begin{bmatrix}2&1\\\\1&1\end{bmatrix}\begin{bmatrix}x\\\\y\end{bmatrix}=\begin{bmatrix}5\\\\3\end{bmatrix}" display />

                        <p>
                            The inverse of the coefficient matrix is:
                        </p>

                        <ScrollMath math="A^{-1}=\begin{bmatrix}1&-1\\\\-1&2\end{bmatrix}" display />

                        <p>Multiply the inverse by the constants:</p>

                        <ScrollMath math="\begin{aligned}X&=A^{-1}B\\\\&=\begin{bmatrix}1&-1\\\\-1&2\end{bmatrix}\begin{bmatrix}5\\\\3\end{bmatrix}\\\\&=\begin{bmatrix}2\\\\1\end{bmatrix}\end{aligned}" display />

                        <BoxedMath math="x=2,\qquad y=1" />

                        <h4>Invertible Square Linear Systems Theorem</h4>

                        <p>
                            A square system of linear equations has a unique solution
                            precisely when its coefficient matrix is invertible.
                            In other words, the following statements are equivalent:
                        </p>

                        <ul>
                            <li>The coefficient matrix has an inverse.</li>
                            <li>The determinant of the coefficient matrix is not zero.</li>
                            <li>The system has exactly one solution.</li>
                        </ul>

                        <ScrollMath math="\det(A) \neq 0 \iff A^{-1} \text{ exists}" display />

                        <p>
                            If the determinant is zero, the inverse matrix does not exist.
                            The system may then have either no solution or infinitely
                            many solutions. We must use elimination or another method
                            to determine which case applies.
                        </p>
                    </div>

                    <PracticeSection
                        id="multivariable-systems-practice"
                        problems={[
                            {
                                prompt: <>Identify whether the following matrix is in REF, RREF, both, or neither: <ScrollMath math="\left[\begin{array}{ccc|c}1&2&0&4\\0&1&3&5\\0&0&1&2\end{array}\right]" display /></>,
                                solution: <>The matrix is in REF because each pivot moves to the right and all entries below pivots are zero. It is not in RREF because there are nonzero entries above some pivots.</>,
                            },
                            {
                                prompt: <>Is the following matrix in RREF? Explain why or why not. <ScrollMath math="\left[\begin{array}{ccc|c}1&0&2&4\\0&1&0&3\\0&0&0&0\end{array}\right]" display /></>,
                                solution: <>Yes. Both pivots equal 1, each is the only nonzero entry in its column, and the zero row is at the bottom.</>,
                            },
                            {
                                prompt: <>Apply the row operation <InlineMath math="R_2\rightarrow R_2-2R_1" /> to the matrix: <ScrollMath math="\left[\begin{array}{cc|c}1&3&5\\2&7&9\end{array}\right]" display /></>,
                                solution: <><ScrollMath math="\left[\begin{array}{cc|c}1&3&5\\\\0&1&-1\end{array}\right]" display /></>,
                            },
                            {
                                prompt: <>Solve the following triangular system using back-substitution: <ScrollMath math="\begin{aligned}x+y+z&=6\\\\y+2z&=5\\\\z&=2\end{aligned}" display /></>,
                                solution: <><ScrollMath math="\begin{aligned}z&=2\\\\y+4&=5\\\\y&=1\\\\x+1+2&=6\\\\x&=3\end{aligned}" display /><BoxedMath math="(x,y,z)=(3,1,2)" /></>,
                            },
                            {
                                prompt: <>Use Gaussian elimination to solve: <ScrollMath math="\begin{aligned}x+y+z&=6\\\\2x-y+z&=3\\\\x+2y-z&=2\end{aligned}" display /></>,
                                solution: <><ScrollMath math="\left[\begin{array}{ccc|c}1&1&1&6\\\\2&-1&1&3\\\\1&2&-1&2\end{array}\right]" display /><ScrollMath math="\xrightarrow{\text{row operations}}\left[\begin{array}{ccc|c}1&1&1&6\\\\0&-3&-1&-9\\\\0&0&-7&-21\end{array}\right]" display /><ScrollMath math="z=3,\quad y=2,\quad x=1" display /><BoxedMath math="(x,y,z)=(1,2,3)" /></>,
                            },
                            {
                                prompt: <>Use Gauss-Jordan elimination to solve: <ScrollMath math="\begin{aligned}x+y&=5\\\\2x-y&=1\end{aligned}" display /></>,
                                solution: <><ScrollMath math="\left[\begin{array}{cc|c}1&1&5\\\\2&-1&1\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&0&2\\\\0&1&3\end{array}\right]" display /><BoxedMath math="x=2,\qquad y=3" /></>,
                            },
                            {
                                prompt: <>Use elimination to determine whether this system has a solution: <ScrollMath math="\begin{aligned}x+y&=2\\\\2x+2y&=5\end{aligned}" display /></>,
                                solution: <><ScrollMath math="\left[\begin{array}{cc|c}1&1&2\\\\2&2&5\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&1&2\\\\0&0&1\end{array}\right]" display />The second row represents <InlineMath math="0=1" />, which is impossible. Therefore, the system has no solution.</>,
                            },
                            {
                                prompt: <>Use elimination to determine whether this system has one solution, no solution, or infinitely many solutions: <ScrollMath math="\begin{aligned}x+y&=4\\\\2x+2y&=8\end{aligned}" display /></>,
                                solution: <><ScrollMath math="\left[\begin{array}{cc|c}1&1&4\\\\2&2&8\end{array}\right]\longrightarrow\left[\begin{array}{cc|c}1&1&4\\\\0&0&0\end{array}\right]" display />The second row represents <InlineMath math="0=0" />, so the equations describe the same line. There are infinitely many solutions.</>,
                            },
                            {
                                prompt: <>Use the inverse matrix method to solve: <ScrollMath math="\begin{aligned}2x+y&=5\\\\x+y&=3\end{aligned}" display /></>,
                                solution: <><ScrollMath math="A^{-1}=\begin{bmatrix}1&-1\\\\-1&2\end{bmatrix}" display /><ScrollMath math="X=\begin{bmatrix}1&-1\\\\-1&2\end{bmatrix}\begin{bmatrix}5\\\\3\end{bmatrix}=\begin{bmatrix}2\\\\1\end{bmatrix}" display /><BoxedMath math="x=2,\qquad y=1" /></>,
                            },
                            {
                                prompt: <>Determine whether the matrix has an inverse: <ScrollMath math="A=\begin{bmatrix}3&6\\\\1&2\end{bmatrix}" display /></>,
                                solution: <><ScrollMath math="\begin{aligned}\det(A)&=3(2)-6(1)\\\\&=6-6\\\\&=0\end{aligned}" display />Since the determinant is zero, the matrix does not have an inverse.</>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 4 */}
                <section id="section4" className="mt-2">
                    <h2>Systems of Inequalities in Two Variables</h2>

                    <p>
                        A linear inequality in two variables describes
                        a region of the coordinate plane rather than
                        a single line. A system of inequalities describes
                        the region where all of the inequalities are
                        satisfied at the same time.
                    </p>

                    <div id="section4-1" className="mx-5">
                        <h3>Graphing Linear Inequalities</h3>

                        <p>
                            To graph a linear inequality, first graph its boundary line.
                            The boundary line is determined by replacing the inequality
                            symbol with an equals sign.
                        </p>

                        <ul>
                            <li>
                                Use a solid line for <InlineMath math="\leq" /> or <InlineMath math="\geq" /> (non-strict) because points on the boundary are included.
                            </li>
                            <li>
                                Use a dashed line for <InlineMath math="<" /> or <InlineMath math=">" /> (strict) because points on the boundary are not included.
                            </li>
                        </ul>

                        <p>
                            Next, shade the region that satisfies the inequality.
                            The shaded area represents all possible solutions.
                        </p>

                        <div className="mt-4">
                            <h4>Example 1: Shading Above a Line</h4>

                            <p>Graph the inequality:</p>
                            <ScrollMath math="y>2x+1" display />

                            <p>
                                The boundary is <InlineMath math="y=2x+1" />. Since the inequality is strictly greater than, the boundary
                                is dashed and the region above the line is shaded.
                            </p>

                            <Mafs viewBox={{ x: [-5, 5], y: [-5, 7] }} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.Inequality
                                    y={{ ">": (x) => 2 * x + 1 }}
                                    fillColor="#3b82f6"
                                    fillOpacity={0.2}
                                    strokeOpacity={0}
                                />
                                <Plot.OfX
                                    y={(x) => 2 * x + 1}
                                    color="#3b82f6"
                                    style="dashed"
                                    weight={2}
                                />
                            </Mafs>

                            <p>
                                The origin <InlineMath math="(0,0)" /> is not part of the
                                shaded region because <InlineMath math="0>2(0)+1" /> is false.
                            </p>
                        </div>

                        <div className="mt-4">
                            <h4>Example 2: Shading Below a Line</h4>

                            <p>Graph the inequality:</p> <ScrollMath math="y\leq -x+3" display />

                            <p>
                                The boundary is <InlineMath math="y=-x+3" />. Since the inequality includes equality, the boundary is solid.
                                The region below the line is shaded.
                            </p>

                            <Mafs viewBox={{ x: [-5, 7], y: [-5, 7] }} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.Inequality
                                    y={{ "<=": (x) => -x + 3 }}
                                    color="#16a34a"
                                    fillOpacity={0.2}
                                />
                            </Mafs>
                        </div>

                        <div className="mt-4">
                            <h4>Example 3: Vertical Inequalities</h4>

                            <p>
                                Not every linear inequality is written in terms of <InlineMath math="y" />. Consider: <ScrollMath math="x\geq 1" display />
                            </p>


                            <p>
                                The boundary is the vertical line <InlineMath math="x=1" />.
                                Since the inequality includes equality, the boundary is solid.
                                Shade the region to the right of the line.
                            </p>

                            <Mafs viewBox={{ x: [-4, 5], y: [-4, 4] }} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.Inequality
                                    x={{ ">=": 1 }}
                                    color="#a855f7"
                                    fillOpacity={0.2}
                                />
                            </Mafs>
                        </div>

                        <div className="mt-4">
                            <h4>Example 4: Horizontal Inequalities</h4>

                            <p>Consider the inequality:</p> <ScrollMath math="y<2" display />

                            <p>
                                The boundary is the horizontal line <InlineMath math="y=2" />.
                                Since the inequality is strictly less than, the boundary is
                                dashed. Shade the region below the line.
                            </p>

                            <Mafs viewBox={{ x: [-5, 5], y: [-4, 5] }} pan={false}>
                                <Coordinates.Cartesian />
                                <Plot.Inequality
                                    y={{ "<": 2 }}
                                    fillColor="#f59e0b"
                                    fillOpacity={0.2}
                                    strokeOpacity={0}
                                />
                                <Plot.OfX
                                    y={() => 2}
                                    color="#f59e0b"
                                    style="dashed"
                                    weight={2}
                                />
                            </Mafs>

                            <p>
                                Remember that the shaded region represents every point that
                                satisfies the inequality, not just the points on the boundary.
                            </p>
                        </div>
                    </div>


                    <div id="section4-2" className="mx-5 mt-4">
                        <h3>Systems of Inequalities</h3>

                        <p>
                            To solve a system of inequalities graphically,
                            graph each inequality and identify the region
                            where all of the shaded regions overlap.
                        </p>

                        <p><strong>Example:</strong> Solve the system graphically.</p>

                        <ScrollMath math="\begin{aligned}y&\geq x+1\\y&< -x+5\end{aligned}" display />

                        <p>
                            The solution is the region above or on the
                            first line and below the second line.
                            The intersection of the two regions is
                            the solution set.
                        </p>

                        <h4>Solving Algebraically</h4>

                        <p>
                            We can also find restrictions on the solution
                            region algebraically. For example, the two
                            boundary lines intersect where:
                        </p>

                        First we set both inequalities equal to each other (substitute for y and replace the inequality sign for an equals)<br/>
                        <ScrollMath math="x+1=-x+5" display /><br/>

                        Solve for x and use the found value and solve for y<br/>
                        <ScrollMath math="2x=4\Rightarrow x=2" display />
                        <ScrollMath math="y=2+1=3" display /><br/>

                        <BoxedMath math="(2,3)" />

                        <p>
                            The intersection point helps determine where
                            the boundaries meet. The inequality symbols
                            determine whether that point is included
                            in the solution region.
                        </p>
                    </div>

                    <div id="section4-3" className="mx-5 mt-4">
                        <h3>Linear Programming</h3>

                        <p>
                            Linear programming is a method for finding
                            the maximum or minimum value of a linear
                            objective function subject to a collection
                            of linear constraints.
                        </p>

                        <p>A linear programming problem has three main parts:</p>

                        <ul>
                            <li>
                                <strong>Decision variables:</strong> The
                                quantities we want to determine.
                            </li>
                            <li>
                                <strong>Constraints:</strong> The
                                inequalities that restrict the possible
                                values of the variables.
                            </li>
                            <li>
                                <strong>Objective function:</strong> The
                                expression we want to maximize or minimize.
                            </li>
                        </ul>

                        <h4>The Feasible Region</h4>

                        <p>
                            The feasible region is the region that satisfies
                            every constraint. For a linear programming
                            problem with a bounded feasible region, the
                            maximum and minimum values occur at one or
                            more of its vertices.
                        </p>

                        <h4>Solving a Linear Programming Problem</h4>

                        <p>
                            Consider a business that produces two products,
                            represented by <InlineMath math="x" /> and <InlineMath math="y" />. Each product contributes
                            to profit, but production is limited by available
                            resources.
                        </p>

                        <p>Suppose the objective is to maximize:</p>

                        <ScrollMath math="P=3x+2y" display />

                        <p>Subject to the constraints:</p>

                        <ScrollMath math="\begin{aligned}x+y&\leq8\\x&\leq5,\quad y\leq6\\x,y&\geq0\end{aligned}" display />

                        <p>
                            The vertices of the feasible region are:
                        </p>

                        <ScrollMath math="(0,0),\ (5,0),\ (5,3),\ (2,6),\ (0,6)" display />

                        <p>Evaluate the objective function at each vertex:</p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center align-middle">
                                <thead>
                                    <tr>
                                        <th>Vertex</th>
                                        <th><InlineMath math="P=3x+2y" /></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td><InlineMath math="(0,0)" /></td><td>0</td></tr>
                                    <tr><td><InlineMath math="(5,0)" /></td><td>15</td></tr>
                                    <tr><td><InlineMath math="(5,3)" /></td><td>21</td></tr>
                                    <tr><td><InlineMath math="(2,6)" /></td><td>18</td></tr>
                                    <tr><td><InlineMath math="(0,6)" /></td><td>12</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            The largest value is 21, which occurs at <InlineMath math="(5,3)" />.
                        </p>

                        <BoxedMath math="P_{\max}=21\text{ at }(5,3)" />
                    </div>

                    <PracticeSection
                        id="systems-inequalities-practice"
                        problems={[
                            {
                                prompt: <>For <InlineMath math="y\leq 3x+2" />, state whether the boundary line is solid or dashed and which side should be shaded.</>,
                                solution: <>
                                    <p>The inequality includes equality, so the boundary is solid. Since y is less than the expression, shade below the line.</p>
                                    <BoxedMath math="\text{Solid line; shade below}" />
                                </>,
                            },
                            {
                                prompt: <>For <InlineMath math="y>-2x+4" />, state whether the boundary line is solid or dashed and which side should be shaded.</>,
                                solution: <>
                                    <p>The inequality is strict, so the boundary is dashed. Shade above the line.</p>
                                    <BoxedMath math="\text{Dashed line; shade above}" />
                                </>,
                            },
                            {
                                prompt: <>Rewrite <InlineMath math="2x+y\geq6" /> in slope-intercept form and describe its graph.</>,
                                solution: <>
                                    <ScrollMath math="y\geq-2x+6" display />
                                    <BoxedMath math="\text{Solid line; shade above}" />
                                </>,
                            },
                            {
                                prompt: <>Does the point <InlineMath math="(2,3)" /> satisfy <InlineMath math="y\geq x+1" />?</>,
                                solution: <>
                                    <ScrollMath math="3\geq2+1" display />
                                    <BoxedMath math="\text{Yes}" />
                                </>,
                            },
                            {
                                prompt: <>Does the point <InlineMath math="(1,2)" /> satisfy both <InlineMath math="y\geq x+2" /> and <InlineMath math="y<4" />?</>,
                                solution: <>
                                    <ScrollMath math="2\geq1+2\quad\text{is false}" display />
                                    <p>The point fails the first inequality.</p>
                                    <BoxedMath math="\text{No}" />
                                </>,
                            },
                            {
                                prompt: <>Find the intersection of the boundary lines <InlineMath math="y=2x+1" /> and <InlineMath math="y=-x+7" />.</>,
                                solution: <>
                                    <ScrollMath math="2x+1=-x+7" display />
                                    <ScrollMath math="3x=6\Rightarrow x=2" display />
                                    <ScrollMath math="y=2(2)+1=5" display />
                                    <BoxedMath math="(2,5)" />
                                </>,
                            },
                            {
                                prompt: <>Find the intersection of the boundary lines <InlineMath math="x+y=10" /> and <InlineMath math="x=4" />.</>,
                                solution: <>
                                    <ScrollMath math="4+y=10" display />
                                    <ScrollMath math="y=6" display />
                                    <BoxedMath math="(4,6)" />
                                </>,
                            },
                            {
                                prompt: <>Maximize <InlineMath math="P=4x+3y" /> subject to <InlineMath math="x\geq0" />, <InlineMath math="y\geq0" />, and <InlineMath math="x+y\leq6" />.</>,
                                solution: <>
                                    <p>The vertices are <InlineMath math="(0,0)" />, <InlineMath math="(6,0)" />, and <InlineMath math="(0,6)" />.</p>
                                    <ScrollMath math="P(0,0)=0,\quad P(6,0)=24,\quad P(0,6)=18" display />
                                    <BoxedMath math="P_{\max}=24\text{ at }(6,0)" />
                                </>,
                            },
                            {
                                prompt: <>Maximize <InlineMath math="P=5x+4y" /> subject to <InlineMath math="x\geq0" />, <InlineMath math="y\geq0" />, <InlineMath math="x\leq4" />, and <InlineMath math="y\leq3" />.</>,
                                solution: <>
                                    <p>The vertices are <InlineMath math="(0,0)" />, <InlineMath math="(4,0)" />, <InlineMath math="(4,3)" />, and <InlineMath math="(0,3)" />.</p>
                                    <ScrollMath math="P(0,0)=0,\quad P(4,0)=20" display />
                                    <ScrollMath math="P(4,3)=32,\quad P(0,3)=12" display />
                                    <BoxedMath math="P_{\max}=32\text{ at }(4,3)" />
                                </>,
                            },
                            {
                                prompt: <>Minimize <InlineMath math="C=2x+5y" /> subject to <InlineMath math="x\geq0" />, <InlineMath math="y\geq0" />, <InlineMath math="x+y\geq4" />, and <InlineMath math="x\geq1" />.</>,
                                solution: <>
                                    <p>The feasible region has a lowest-cost vertex at <InlineMath math="(4,0)" /> or <InlineMath math="(1,3)" /> along the boundary <InlineMath math="x+y=4" />.</p>
                                    <ScrollMath math="C(4,0)=8,\qquad C(1,3)=17" display />
                                    <p>Along the boundary, increasing y increases the cost, so the minimum occurs at <InlineMath math="(4,0)" />.</p>
                                    <BoxedMath math="C_{\min}=8\text{ at }(4,0)" />
                                </>,
                            },
                        ]}
                    />
                </section>

            </div>
        </>
    );
}