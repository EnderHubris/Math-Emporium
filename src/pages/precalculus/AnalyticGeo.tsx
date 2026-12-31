import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";
import { Coordinates, Mafs, Plot, Point } from "mafs";

const TOC: TocItem[] = [
    {
        id: "section1",
        title: "Conic Sections and Parabolas",
        subsections: [
            { id: "section1-1", title: "Parabolas" },
            { id: "section1-2", title: "Parabola Formulas" },
            { id: "section1-3", title: "Finding Focus and Directrix" },
            { id: "section1-4", title: "Finding a Parabola Equation" },
        ],
    },
    {
        id: "section2",
        title: "Ellipses",
        subsections: [
            { id: "section2-1", title: "Ellipses and Their Properties" },
            { id: "section2-2", title: "Ellipse Formulas" },
            { id: "section2-3", title: "Finding an Ellipse Equation" },
            { id: "section2-4", title: "Identifying Ellipse Features" },
            { id: "section2-5", title: "Graphing Ellipses" },
        ],
    },
    {
        id: "section3",
        title: "Hyperbolas",
        subsections: [
            { id: "section3-1", title: "Hyperbolas and Their Properties" },
            { id: "section3-2", title: "Hyperbola Formulas" },
            { id: "section3-3", title: "Finding Vertices and Foci" },
            { id: "section3-4", title: "Finding a Hyperbola Equation" },
            { id: "section3-5", title: "Graphing and Key Points" },
        ],
    },
];

export default function AnalyticGeo() {
    return (
        <>
            <h1>Analytic Geometry in Two and Three Dimensions</h1>

            <p className="text-muted">
                In this section we will explore conic sections, including
                parabolas, ellipses, and hyperbolas. We will learn their
                equations, identify their important features, and graph
                each type of conic.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                {/* SECTION 1: PARABOLAS */}
                <section id="section1" className="mt-2">
                    <h2>Conic Sections and Parabolas</h2>

                    <div id="section1-1" className="mx-5">
                        <h3>Parabolas</h3>

                        <p>
                            A <strong>parabola</strong> is a U-shaped curve
                            formed by all points that are the same distance
                            from a fixed point called the <strong>focus</strong> and
                            a fixed line called the <strong>directrix</strong>.
                        </p>

                        <p>
                            Every parabola has several important features:
                        </p>

                        <ul>
                            <li>
                                <strong>Vertex:</strong> The turning point
                                of the parabola.
                            </li>
                            <li>
                                <strong>Focus:</strong> A fixed point inside
                                the curve that helps define the parabola.
                            </li>
                            <li>
                                <strong>Directrix:</strong> A fixed line
                                outside the curve.
                            </li>
                            <li>
                                <strong>Axis of symmetry:</strong> A line
                                passing through the vertex and focus that
                                divides the parabola into two symmetrical halves.
                            </li>
                        </ul>

                        <p>
                            The distance from the vertex to the focus is
                            called the <strong>focal length</strong>.
                            The same distance separates the vertex from
                            the directrix.
                        </p>

                        <h4>Structure of a Parabola</h4>

                        <p>
                            The following graph shows a parabola opening
                            upward. Notice how the focus and directrix
                            are positioned on opposite sides of the vertex.
                        </p>

                        <Mafs viewBox={{ x: [-5, 5], y: [-4, 7] }} pan={false}>
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => x * x / 8}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Plot.OfX
                                y={() => -2}
                                color="#dc2626"
                                style="dashed"
                                weight={2}
                            />
                            <Point x={0} y={0} color="#16a34a" />
                            <Point x={0} y={2} color="#dc2626" />
                        </Mafs>

                        <ul>
                            <li><span className="text-success">Green:</span> Vertex at (0, 0).</li>
                            <li><span className="text-danger">Red point:</span> Focus at (0, 2).</li>
                            <li><span className="text-danger">Red dashed line:</span> Directrix at y = -2.</li>
                            <li><span className="text-primary">Blue:</span> Parabola.</li>
                        </ul>
                    </div>

                    <div id="section1-2" className="mx-5">
                        <h3>Parabola Formulas</h3>

                        <p>
                            The equation of a parabola depends on its
                            orientation and the location of its vertex.
                            The value <InlineMath math="p" /> represents
                            the signed distance from the vertex to the focus.
                        </p>

                        <h4>Vertex at the Origin</h4>

                        <p>
                            When the vertex is at <InlineMath math="(0,0)" />,
                            there are two possible orientations.
                        </p>

                        <p><strong>Vertical parabola:</strong></p>

                        <ScrollMath math="x^2=4py" display />

                        <ul>
                            <li>Focus: <InlineMath math="(0,p)" /></li>
                            <li>Directrix: <InlineMath math="y=-p" /></li>
                            <li>Axis of symmetry: <InlineMath math="x=0" /></li>
                        </ul>

                        <p><strong>Horizontal parabola:</strong></p>

                        <ScrollMath math="y^2=4px" display />

                        <ul>
                            <li>Focus: <InlineMath math="(p,0)" /></li>
                            <li>Directrix: <InlineMath math="x=-p" /></li>
                            <li>Axis of symmetry: <InlineMath math="y=0" /></li>
                        </ul>

                        <h4>Vertex at (h, k)</h4>

                        <p>
                            When the vertex is translated to <InlineMath math="(h,k)" />, the equations become:
                        </p>

                        <p><strong>Vertical parabola:</strong></p>

                        <ScrollMath math="(x-h)^2=4p(y-k)" display />

                        <ul>
                            <li>Vertex: <InlineMath math="(h,k)" /></li>
                            <li>Focus: <InlineMath math="(h,k+p)" /></li>
                            <li>Directrix: <InlineMath math="y=k-p" /></li>
                            <li>Axis of symmetry: <InlineMath math="x=h" /></li>
                        </ul>

                        <p><strong>Horizontal parabola:</strong></p>

                        <ScrollMath math="(y-k)^2=4p(x-h)" display />

                        <ul>
                            <li>Vertex: <InlineMath math="(h,k)" /></li>
                            <li>Focus: <InlineMath math="(h+p,k)" /></li>
                            <li>Directrix: <InlineMath math="x=h-p" /></li>
                            <li>Axis of symmetry: <InlineMath math="y=k" /></li>
                        </ul>

                        <h4>Focal Length and Focal Width</h4>

                        <p>
                            The absolute value of <InlineMath math="p" />
                            gives the focal length, which is the distance
                            between the vertex and focus.
                        </p>

                        <ScrollMath math="\text{Focal Length}=|p|" display />

                        <p>
                            The <strong>focal width</strong>, also called
                            the length of the latus rectum, is the width
                            of the parabola measured through the focus
                            perpendicular to its axis of symmetry.
                        </p>

                        <ScrollMath math="\text{Focal Width}=4|p|" display />
                    </div>

                    <div id="section1-3" className="mx-5 mt-3">
                        <h3>Finding Focus and Directrix</h3>

                        <p>
                            To find the focus and directrix, compare the
                            equation with the standard form and identify
                            the value of <InlineMath math="p" />.
                        </p>

                        <p><strong>Example:</strong> Find the vertex, focus,
                            directrix, focal length, and focal width of:
                        </p>

                        <ScrollMath math="(x-2)^2=12(y-1)" display />

                        <p><strong>Step 1: Identify the values.</strong></p>

                        <ScrollMath math="\begin{aligned}h&=2\\\\k&=1\\\\4p&=12\\\\p&=3\end{aligned}" display />

                        <p>
                            Since the equation is in vertical form,
                            the parabola opens upward.
                        </p>

                        <p><strong>Step 2: Find the vertex.</strong></p>

                        <ScrollMath math="(h,k)=(2,1)" display />

                        <p><strong>Step 3: Find the focus.</strong></p>

                        <ScrollMath math="\begin{aligned}(h,k+p)&=(2,1+3)\\\\&=(2,4)\end{aligned}" display />

                        <p><strong>Step 4: Find the directrix.</strong></p>

                        <ScrollMath math="\begin{aligned}y&=k-p\\\\&=1-3\\\\&=-2\end{aligned}" display />

                        <p><strong>Step 5: Find the focal length and width.</strong></p>

                        <ScrollMath math="\begin{aligned}\text{Focal Length}&=|3|=3\\\\\text{Focal Width}&=4|3|=12\end{aligned}" display />

                        <BoxedMath math="\displaystyle \begin{aligned}\text{Vertex}&=(2,1) \\\ \text{Focus}&=(2,4)\\\ \text{Directrix}&:y=-2\\\ \text{Focal Length}&=3\\\ \text{Focal Width}&=12\end{aligned}" />
                    </div>

                    <div id="section1-4" className="mx-5 mt-3">
                        <h3>Finding a Parabola Equation</h3>

                        <p>
                            If we are given the vertex and focus, we can
                            use their positions to determine the equation
                            of the parabola.
                        </p>

                        <p>
                            <strong>Example:</strong> Find the standard
                            equation of a parabola with vertex
                            <InlineMath math="(2,-1)" /> and focus
                            <InlineMath math="(2,2)" />.
                        </p>

                        <p><strong>Step 1: Identify the vertex.</strong></p>

                        <ScrollMath math="(h,k)=(2,-1)" display />

                        <p>
                            The focus has the same x-coordinate as the
                            vertex, so the parabola is vertical.
                        </p>

                        <p><strong>Step 2: Find p.</strong></p>

                        <ScrollMath math="p=2-(-1)=3" display />

                        <p>
                            Since the focus is above the vertex, the
                            parabola opens upward.
                        </p>

                        <p><strong>Step 3: Substitute into the standard form.</strong></p>

                        <ScrollMath math="\begin{aligned}(x-h)^2&=4p(y-k)\\\\(x-2)^2&=4(3)(y+1)\\\\(x-2)^2&=12(y+1)\end{aligned}" display />

                        <BoxedMath math="(x-2)^2=12(y+1)" />
                    </div>

                    <PracticeSection
                        id="parabola-practice"
                        problems={[
                            {
                                prompt: <>Identify the vertex, focus, and directrix of <InlineMath math="x^2=20y" />.</>,
                                solution: <><ScrollMath math="4p=20\Rightarrow p=5" display /><BoxedMath math="V=(0,0),\quad F=(0,5),\quad y=-5" /></>,
                            },
                            {
                                prompt: <>Identify the focus and directrix of <InlineMath math="y^2=-12x" />.</>,
                                solution: <><ScrollMath math="4p=-12\Rightarrow p=-3" display /><BoxedMath math="F=(-3,0),\quad x=3" /></>,
                            },
                            {
                                prompt: <>Find the focal length and focal width of <InlineMath math="(x-3)^2=16(y+2)" />.</>,
                                solution: <><ScrollMath math="4p=16\Rightarrow p=4" display /><BoxedMath math="\text{Length}=4,\quad \text{Width}=16" /></>,
                            },
                            {
                                prompt: <>Find the vertex, focus, and directrix of <InlineMath math="(y-2)^2=8(x+1)" />.</>,
                                solution: <><ScrollMath math="p=2,\quad (h,k)=(-1,2)" display /><BoxedMath math="V=(-1,2),\quad F=(1,2),\quad x=-3" /></>,
                            },
                            {
                                prompt: <>Find the standard equation of a parabola with vertex <InlineMath math="(1,2)" /> and focus <InlineMath math="(1,5)" />.</>,
                                solution: <><ScrollMath math="p=5-2=3" display /><BoxedMath math="(x-1)^2=12(y-2)" /></>,
                            },
                            {
                                prompt: <>Find the standard equation of a parabola with vertex <InlineMath math="(-2,3)" /> and focus <InlineMath math="(1,3)" />.</>,
                                solution: <><ScrollMath math="p=1-(-2)=3" display /><BoxedMath math="(y-3)^2=12(x+2)" /></>,
                            },
                            {
                                prompt: <>Find the focus and directrix of <InlineMath math="(x+4)^2=-20(y-1)" />.</>,
                                solution: <><ScrollMath math="p=-5,\quad (h,k)=(-4,1)" display /><BoxedMath math="F=(-4,-4),\quad y=6" /></>,
                            },
                            {
                                prompt: <>A parabola has a focal width of 24 and opens downward. Find the value of <InlineMath math="p" />.</>,
                                solution: <><ScrollMath math="4|p|=24\Rightarrow |p|=6" display />Since it opens downward, p is negative. <BoxedMath math="p=-6" /></>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 2: ELLIPSES */}
                <section id="section2" className="mt-2">
                    <h2>Ellipses</h2>

                    <div id="section2-1" className="mx-5">
                        <h3>Ellipses and Their Properties</h3>

                        <p>
                            An <strong>ellipse</strong> is a closed oval-shaped
                            curve consisting of all points where the sum of
                            the distances to two fixed points, called <strong> foci</strong>, is constant.
                        </p>

                        <p>Every ellipse has several important features:</p>

                        <ul>
                            <li>
                                <strong>Center:</strong> The midpoint of the
                                ellipse.
                            </li>
                            <li>
                                <strong>Major axis:</strong> The longest
                                diameter of the ellipse.
                            </li>
                            <li>
                                <strong>Minor axis:</strong> The shortest
                                diameter of the ellipse.
                            </li>
                            <li>
                                <strong>Vertices:</strong> The endpoints of
                                the major axis.
                            </li>
                            <li>
                                <strong>Co-vertices:</strong> The endpoints
                                of the minor axis.
                            </li>
                            <li>
                                <strong>Foci:</strong> Two fixed points inside
                                the ellipse that determine its shape.
                            </li>
                        </ul>

                        <p>
                            The distance from the center to a vertex is
                            represented by <InlineMath math="a" />, while
                            the distance from the center to a co-vertex is
                            represented by <InlineMath math="b" />.
                            The distance from the center to a focus is
                            represented by <InlineMath math="c" />.
                        </p>
                    </div>

                    <div id="section2-2" className="mx-5">
                        <h3>Ellipse Formulas</h3>

                        <p>
                            The major axis determines whether an ellipse is horizontal or vertical. By convention, <InlineMath math="a>b" />.
                        </p>

                        <h4>Center at the Origin</h4>

                        <p><strong>Horizontal major axis:</strong></p>

                        <ScrollMath math="\frac{x^2}{a^2}+\frac{y^2}{b^2}=1" display />

                        <ul>
                            <li>Vertices: <InlineMath math="(\pm a,0)" /></li>
                            <li>Co-vertices: <InlineMath math="(0,\pm b)" /></li>
                            <li>Foci: <InlineMath math="(\pm c,0)" /></li>
                        </ul>

                        <p><strong>Vertical major axis:</strong></p>

                        <ScrollMath math="\frac{x^2}{b^2}+\frac{y^2}{a^2}=1" display />

                        <ul>
                            <li>Vertices: <InlineMath math="(0,\pm a)" /></li>
                            <li>Co-vertices: <InlineMath math="(\pm b,0)" /></li>
                            <li>Foci: <InlineMath math="(0,\pm c)" /></li>
                        </ul>

                        <h4>Center at (h, k)</h4>

                        <p><strong>Horizontal major axis:</strong></p>

                        <ScrollMath math="\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1" display />

                        <ul>
                            <li>Vertices: <InlineMath math="(h\pm a,k)" /></li>
                            <li>Co-vertices: <InlineMath math="(h,k\pm b)" /></li>
                            <li>Foci: <InlineMath math="(h\pm c,k)" /></li>
                        </ul>

                        <p><strong>Vertical major axis:</strong></p>

                        <ScrollMath math="\frac{(x-h)^2}{b^2}+\frac{(y-k)^2}{a^2}=1" display />

                        <ul>
                            <li>Vertices: <InlineMath math="(h,k\pm a)" /></li>
                            <li>Co-vertices: <InlineMath math="(h\pm b,k)" /></li>
                            <li>Foci: <InlineMath math="(h,k\pm c)" /></li>
                        </ul>

                        <h4>The Pythagorean Relationship</h4>

                        <p>
                            The values <InlineMath math="a" />, <InlineMath math="b" />, and <InlineMath math="c" /> are related by:
                        </p>

                        <BoxedMath math="c^2=a^2-b^2" />

                        <p>
                            This equation allows us to find the foci once
                            the major and minor axis lengths are known.
                        </p>

                        <h4>Eccentricity</h4>

                        <p>
                            <strong>Eccentricity</strong> describes how
                            stretched or circular an ellipse is. It is
                            calculated using the distance to a focus
                            divided by the semi-major axis.
                        </p>

                        <ScrollMath math="e=\frac{c}{a}=\frac{\sqrt{a^2-b^2}}{a}" display />

                        <p>
                            For an ellipse, eccentricity is always between
                            0 and 1. An eccentricity closer to 0 means the
                            ellipse is more circular, while a value closer
                            to 1 means it is more elongated.
                        </p>
                    </div>

                    <div id="section2-3" className="mx-5">
                        <h3>Finding an Ellipse Equation</h3>

                        <p>
                            We can construct the equation of an ellipse
                            when given its major axis endpoints and the
                            length of its minor axis.
                        </p>

                        <p>
                            <strong>Example:</strong> Find the standard
                            equation of an ellipse with major axis endpoints <InlineMath math="(-4,2)" /> and <InlineMath math="(4,2)" />, and
                            a minor axis length of 6.
                        </p>

                        <p><strong>Step 1: Find the center.</strong></p>

                        <p>
                            The center is the midpoint of the major axis
                            endpoints.
                        </p>

                        <ScrollMath math="\begin{aligned}h&=\frac{-4+4}{2}=0\\\\k&=\frac{2+2}{2}=2\end{aligned}" display /><br/>

                        <ScrollMath math="(h,k)=(0,2)" display />

                        <p><strong>Step 2: Find a and b.</strong></p>

                        <p>
                            The major axis has a total length of 8, so
                            its semi-major axis is 4. The minor axis has
                            a total length of 6, so its semi-minor axis
                            is 3.
                        </p>

                        <ScrollMath math="a=4,\qquad b=3" display />

                        <p>
                            Since the major axis is horizontal, use:
                        </p>

                        <ScrollMath math="\frac{(x-h)^2}{a^2}+\frac{(y-k)^2}{b^2}=1" display />

                        <p><strong>Step 3: Substitute.</strong></p>

                        <ScrollMath math="\begin{aligned}\frac{(x-0)^2}{4^2}+\frac{(y-2)^2}{3^2}&=1\\\\\frac{x^2}{16}+\frac{(y-2)^2}{9}&=1\end{aligned}" display /><br/>

                        <BoxedMath math="\displaystyle \frac{x^2}{16}+\frac{(y-2)^2}{9}=1" style={{ display: 'inline-block', paddingTop: '14px' }} />
                    </div>

                    <div id="section2-4" className="mx-5 mt-3">
                        <h3>Identifying Ellipse Features</h3>

                        <p>
                            When an ellipse equation is given, we can
                            identify its center, vertices, co-vertices,
                            and foci by comparing it with standard form.
                        </p>

                        <p><strong>Example:</strong> Find the center, vertices,
                            co-vertices, and foci of:
                        </p>

                        <ScrollMath math="9x^2+4y^2=36" display />

                        <p><strong>Step 1: Rewrite in standard form.</strong></p>

                        <ScrollMath math="\frac{x^2}{4}+\frac{y^2}{9}=1" display />

                        <p>
                            Since the larger denominator is underneath
                            the y-term, the major axis is vertical.
                        </p>

                        <p><strong>Step 2: Identify a and b.</strong></p>

                        <ScrollMath math="a^2=9,\qquad b^2=4" display /><br/>

                        <ScrollMath math="a=3,\qquad b=2" display /><br/>

                        <p><strong>Step 3: Find the center and vertices.</strong></p>

                        <ScrollMath math="\text{Center}=(0,0)" display /><br/>

                        <ScrollMath math="\text{Vertices}=(0,\pm3)" display /><br/>

                        <p><strong>Step 4: Find the co-vertices.</strong></p>

                        <ScrollMath math="\text{Co-vertices}=(\pm2,0)" display />

                        <p><strong>Step 5: Find the foci.</strong></p>

                        <ScrollMath math="\begin{aligned}c^2&=a^2-b^2\\\\&=9-4\\\\c&=\sqrt5\end{aligned}" display /><br/>

                        <ScrollMath math="\text{Foci}=(0,\pm\sqrt5)" display /><br/>

                        <BoxedMath math="\begin{aligned}\text{Center}&=(0,0)\\\\ \text{Vertices}&=(0,\pm3)\\\\ \text{Co-vertices}&=(\pm2,0)\\\\ \text{Foci}&=(0,\pm\sqrt5)\end{aligned}" />
                    </div>

                    <div id="section2-5" className="mx-5 mt-3">
                        <h3>Graphing Ellipses</h3>

                        <p>
                            To graph an ellipse, first identify its center,
                            vertices, and co-vertices. These points determine
                            the major and minor axes and help us sketch
                            the curve.
                        </p>

                        <h4>Example 1: Horizontal Ellipse</h4>

                        <ScrollMath math="\frac{x^2}{25}+\frac{y^2}{9}=1" display />

                        <p>
                            The center is <InlineMath math="(0,0)" />,
                            the semi-major axis is 5, and the semi-minor
                            axis is 3. The major axis is horizontal.
                        </p>

                        <Mafs viewBox={{ x: [-7, 7], y: [-5, 5] }} pan={false}>
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => 3 * Math.sqrt(Math.max(0, 1 - x * x / 25))}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Plot.OfX
                                y={(x) => -3 * Math.sqrt(Math.max(0, 1 - x * x / 25))}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Point x={0} y={0} color="#16a34a" />
                            <Point x={-5} y={0} color="#dc2626" />
                            <Point x={5} y={0} color="#dc2626" />
                            <Point x={0} y={-3} color="#a855f7" />
                            <Point x={0} y={3} color="#a855f7" />
                            <Point x={-4} y={0} color="#f59e0b" />
                            <Point x={4} y={0} color="#f59e0b" />
                        </Mafs>

                        <ul>
                            <li><span style={{ color: "#16a34a" }}>Green:</span> Center.</li>
                            <li><span style={{ color: "#dc2626" }}>Red:</span> Major axis vertices.</li>
                            <li><span style={{ color: "#a855f7" }}>Purple:</span> Minor axis co-vertices.</li>
                            <li><span style={{ color: "#f59e0b" }}>Orange:</span> Foci.</li>
                        </ul>

                        <h4>Example 2: Vertical Ellipse</h4>

                        <ScrollMath math="\frac{(x-1)^2}{4}+\frac{(y+1)^2}{16}=1" display />

                        <p>
                            The center is <InlineMath math="(1,-1)" />.
                            Since the larger denominator is under the
                            y-term, the major axis is vertical.
                        </p>

                        <Mafs viewBox={{ x: [-4, 6], y: [-7, 5] }} pan={false} preserveAspectRatio={false} >
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => -1 + 4 * Math.sqrt(Math.max(0, 1 - (x - 1) ** 2 / 4))}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Plot.OfX
                                y={(x) => -1 - 4 * Math.sqrt(Math.max(0, 1 - (x - 1) ** 2 / 4))}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Point x={1} y={-1} color="#16a34a" />
                            <Point x={1} y={3} color="#dc2626" />
                            <Point x={1} y={-5} color="#dc2626" />
                            <Point x={-1} y={-1} color="#a855f7" />
                            <Point x={3} y={-1} color="#a855f7" />
                            <Point x={1} y={-1 + 2 * Math.sqrt(3)} color="#f59e0b" />
                            <Point x={1} y={-1 - 2 * Math.sqrt(3)} color="#f59e0b" />
                        </Mafs>
                    </div>

                    <PracticeSection
                        id="ellipse-practice"
                        problems={[
                            {
                                prompt: <>Find the center, vertices, and foci of <InlineMath math="\frac{x^2}{36}+\frac{y^2}{20}=1" />.</>,
                                solution: <><ScrollMath math="a=6,\quad b=2\\sqrt5,\quad c=\\sqrt{36-20}=4" display /><BoxedMath math="C=(0,0),\quad V=(\pm6,0),\quad F=(\pm4,0)" /></>,
                            },
                            {
                                prompt: <>Find the center, vertices, and foci of <InlineMath math="\frac{x^2}{16}+\frac{y^2}{25}=1" />.</>,
                                solution: <><ScrollMath math="a=5,\quad b=4,\quad c=3" display /><BoxedMath math="C=(0,0),\quad V=(0,\pm5),\quad F=(0,\pm3)" /></>,
                            },
                            {
                                prompt: <>Find the eccentricity of an ellipse with <InlineMath math="a=10" /> and <InlineMath math="b=8" />.</>,
                                solution: <><ScrollMath math="c=\\sqrt{100-64}=6" display /><BoxedMath math="e=\frac{6}{10}=0.6" /></>,
                            },
                            {
                                prompt: <>Find the equation of an ellipse with center <InlineMath math="(0,0)" />, horizontal major axis of length 12, and minor axis of length 8.</>,
                                solution: <><ScrollMath math="a=6,\quad b=4" display /><BoxedMath math="\frac{x^2}{36}+\frac{y^2}{16}=1" /></>,
                            },
                            {
                                prompt: <>Find the standard equation of an ellipse whose major axis endpoints are <InlineMath math="(-5,1)" /> and <InlineMath math="(5,1)" />, and whose minor axis length is 6.</>,
                                solution: <><ScrollMath math="C=(0,1),\quad a=5,\quad b=3" display /><BoxedMath math="\frac{x^2}{25}+\frac{(y-1)^2}{9}=1" /></>,
                            },
                            {
                                prompt: <>Find the center, vertices, co-vertices, and foci of <InlineMath math="\frac{(x-2)^2}{9}+\frac{(y+1)^2}{25}=1" />.</>,
                                solution: <><ScrollMath math="a=5,\quad b=3,\quad c=4" display /><BoxedMath math="\begin{aligned}C&=(2,-1)\\\\V&=(2,4),(2,-6)\\\\CV&=(5,-1),(-1,-1)\\\\F&=(2,3),(2,-5)\end{aligned}" /></>,
                            },
                            {
                                prompt: <>An ellipse has <InlineMath math="a=13" /> and <InlineMath math="c=5" />. Find <InlineMath math="b" />.</>,
                                solution: <><ScrollMath math="b^2=a^2-c^2=169-25=144" display /><BoxedMath math="b=12" /></>,
                            },
                            {
                                prompt: <>Determine whether the ellipse <InlineMath math="\frac{(x+1)^2}{4}+\frac{(y-3)^2}{49}=1" /> is horizontal or vertical, and identify its vertices.</>,
                                solution: <>The larger denominator is under the y-term, so the major axis is vertical. <BoxedMath math="V=(-1,10),\quad (-1,-4)" /></>,
                            },
                        ]}
                    />
                </section>

                {/* SECTION 3: HYPERBOLAS */}
                <section id="section3" className="mt-2">
                    <h2>Hyperbolas</h2>

                    <div id="section3-1" className="mx-5">
                        <h3>Hyperbolas and Their Properties</h3>

                        <p>
                            A <strong>hyperbola</strong> is a curve consisting
                            of two separate branches. For every point on
                            the hyperbola, the absolute difference between
                            its distances to two fixed points, called
                            <strong> foci</strong>, is constant.
                        </p>

                        <p>Important features of a hyperbola include:</p>

                        <ul>
                            <li>
                                <strong>Center:</strong> The midpoint between
                                the two branches.
                            </li>
                            <li>
                                <strong>Vertices:</strong> The points where
                                the branches are closest to the center.
                            </li>
                            <li>
                                <strong>Foci:</strong> Fixed points located
                                along the transverse axis.
                            </li>
                            <li>
                                <strong>Transverse axis:</strong> The axis
                                passing through the center and vertices.
                            </li>
                            <li>
                                <strong>Conjugate axis:</strong> The axis
                                perpendicular to the transverse axis.
                            </li>
                            <li>
                                <strong>Asymptotes:</strong> Lines that
                                the branches approach as they extend outward.
                            </li>
                        </ul>

                        <p>
                            A hyperbola can open horizontally or vertically.
                            Its orientation is determined by which squared
                            variable has the positive term in its equation.
                        </p>
                    </div>

                    <div id="section3-2" className="mx-5">
                        <h3>Hyperbola Formulas</h3>

                        <h4>Center at the Origin</h4>

                        <p><strong>Horizontal transverse axis:</strong></p>

                        <ScrollMath math="\frac{x^2}{a^2}-\frac{y^2}{b^2}=1" display />

                        <ul>
                            <li>Vertices: <InlineMath math="(\pm a,0)" /></li>
                            <li>Foci: <InlineMath math="(\pm c,0)" /></li>
                            <li>Asymptotes: <InlineMath math="\displaystyle y=\pm\frac{b}{a}x" /></li>
                        </ul>

                        <p><strong>Vertical transverse axis:</strong></p>

                        <ScrollMath math="\frac{y^2}{a^2}-\frac{x^2}{b^2}=1" display />

                        <ul>
                            <li>Vertices: <InlineMath math="(0,\pm a)" /></li>
                            <li>Foci: <InlineMath math="(0,\pm c)" /></li>
                            <li>Asymptotes: <InlineMath math="\displaystyle y=\pm\frac{a}{b}x" /></li>
                        </ul>

                        <h4>Center at (h, k)</h4>

                        <p><strong>Horizontal transverse axis:</strong></p>

                        <ScrollMath math="\frac{(x-h)^2}{a^2}-\frac{(y-k)^2}{b^2}=1" display />

                        <ul>
                            <li>Center: <InlineMath math="(h,k)" /></li>
                            <li>Vertices: <InlineMath math="(h\pm a,k)" /></li>
                            <li>Foci: <InlineMath math="(h\pm c,k)" /></li>
                            <li>
                                Asymptotes: <InlineMath math="\displaystyle y-k=\pm\frac{b}{a}(x-h)" />
                            </li>
                        </ul>

                        <p><strong>Vertical transverse axis:</strong></p>

                        <ScrollMath math="\frac{(y-k)^2}{a^2}-\frac{(x-h)^2}{b^2}=1" display />

                        <ul>
                            <li>Center: <InlineMath math="(h,k)" /></li>
                            <li>Vertices: <InlineMath math="(h,k\pm a)" /></li>
                            <li>Foci: <InlineMath math="(h,k\pm c)" /></li>
                            <li>
                                Asymptotes: <InlineMath math="\displaystyle y-k=\pm\frac{a}{b}(x-h)" />
                            </li>
                        </ul>

                        <h4>Pythagorean Relationship</h4>

                        <p>
                            Unlike ellipses, hyperbolas use addition
                            in their Pythagorean relationship:
                        </p>

                        <BoxedMath math="c^2=a^2+b^2" />

                        <p>
                            This allows us to calculate the distance
                            from the center to either focus.
                        </p>

                        <h4>Eccentricity</h4>

                        <p>
                            Eccentricity describes the shape of a conic.
                            For a hyperbola, eccentricity is calculated
                            using the same ratio as an ellipse:
                        </p>

                        <ScrollMath math="e=\frac{c}{a}" display />

                        <p>
                            The eccentricity of a hyperbola is always
                            greater than 1.
                        </p>
                    </div>

                    <div id="section3-3" className="mx-5">
                        <h3>Finding Vertices and Foci</h3>

                        <p>
                            To identify the vertices and foci, compare
                            the equation with standard form. The positive
                            squared term determines the direction in
                            which the hyperbola opens.
                        </p>

                        <p><strong>Example:</strong> Find the center,
                            vertices, foci, and asymptotes of:
                        </p>

                        <ScrollMath math="\frac{(x-1)^2}{9}-\frac{(y+2)^2}{16}=1" display />

                        <p><strong>Step 1: Identify the values.</strong></p>

                        <ScrollMath math="\begin{aligned}h&=1\\\\k&=-2\\\\a^2&=9\\\\b^2&=16\end{aligned}" display />

                        <p>
                            Since the x-term is positive, this is a
                            horizontal hyperbola.
                        </p>

                        <p><strong>Step 2: Find the center and vertices.</strong></p>

                        <ScrollMath math="C=(1,-2)" display /><br/>

                        <ScrollMath math="\begin{aligned}(h\pm a,k)&=(1\pm3,-2)\\\\&=(-2,-2),(4,-2)\end{aligned}" display /><br/>

                        <p><strong>Step 3: Find the foci.</strong></p>

                        <ScrollMath math="\begin{aligned}c^2&=a^2+b^2\\\\&=9+16\\\\c&=5\end{aligned}" display /><br/>

                        <ScrollMath math="F=(1\pm5,-2)" display /><br/>

                        <p><strong>Step 4: Find the asymptotes.</strong></p>

                        <ScrollMath math="\begin{aligned}y-k&=\pm\frac{b}{a}(x-h)\\\\y+2&=\pm\frac{4}{3}(x-1)\end{aligned}" display /><br/>

                        <ScrollMath className="boxed-math" math="\begin{aligned} \text{Center} &= (1,-2) \\ \text{Vertices} &= (-2,-2),(4,-2) \\ \text{Foci} &= (-4,-2),(6,-2) \\ \text{Asymptotes} &= y+2=\pm\frac{4}{3}(x-1) \end{aligned}" />
                    </div>

                    <div id="section3-4" className="mx-5">
                        <h3>Finding a Hyperbola Equation</h3>

                        <p>
                            If we know the center, a vertex, and a focus,
                            we can determine the equation of a hyperbola.
                        </p>

                        <p>
                            <strong>Example:</strong> Find the standard
                            equation of a hyperbola with center
                            <InlineMath math="(2,-1)" />, vertex
                            <InlineMath math="(5,-1)" />, and focus
                            <InlineMath math="(7,-1)" />.
                        </p>

                        <p><strong>Step 1: Identify the orientation.</strong></p>

                        <p>
                            The vertex and focus have the same y-coordinate
                            as the center, so the hyperbola opens horizontally.
                        </p>

                        <p><strong>Step 2: Find a and c.</strong></p>

                        <ScrollMath math="a=5-2=3" display /><br/>

                        <ScrollMath math="c=7-2=5" display /><br/>

                        <p><strong>Step 3: Find b.</strong></p>

                        <ScrollMath math="\begin{aligned}c^2&=a^2+b^2\\\\25&=9+b^2\\\\b^2&=16\end{aligned}" display />

                        <p><strong>Step 4: Substitute into standard form.</strong></p>

                        <ScrollMath math="\frac{(x-2)^2}{9}-\frac{(y+1)^2}{16}=1" display /><br/>

                        <ScrollMath className="boxed-math" math="\frac{(x-2)^2}{9}-\frac{(y+1)^2}{16}=1" display />
                    </div>

                    <div id="section3-5" className="mx-5">
                        <h3>Graphing and Key Points</h3>

                        <p>
                            To graph a hyperbola, first locate its center,
                            vertices, and the corners of its guide rectangle.
                            The asymptotes pass through the center and
                            opposite corners of this rectangle.
                        </p>

                        <p>
                            The rectangle has horizontal and vertical distances
                            of <InlineMath math="a" /> and <InlineMath math="b" /> from
                            the center, depending on the orientation.
                        </p>

                        <h4>Example 1: Horizontal Hyperbola</h4>

                        <ScrollMath math="\frac{x^2}{9}-\frac{y^2}{16}=1" display />

                        <p>
                            The center is <InlineMath math="(0,0)" />,
                            <InlineMath math="a=3" />, and
                            <InlineMath math="b=4" />. The hyperbola
                            opens left and right.
                        </p>

                        <Mafs viewBox={{ x: [-8, 8], y: [-7, 7] }} pan={false}>
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => 4 * Math.sqrt(Math.max(0, x * x / 9 - 1))}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Plot.OfX
                                y={(x) => -4 * Math.sqrt(Math.max(0, x * x / 9 - 1))}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Plot.OfX
                                y={(x) => 4 * x / 3}
                                color="#dc2626"
                                style="dashed"
                            />
                            <Plot.OfX
                                y={(x) => -4 * x / 3}
                                color="#dc2626"
                                style="dashed"
                            />
                            <Point x={0} y={0} color="#16a34a" />
                            <Point x={-3} y={0} color="#f59e0b" />
                            <Point x={3} y={0} color="#f59e0b" />
                            <Point x={-5} y={0} color="#a855f7" />
                            <Point x={5} y={0} color="#a855f7" />
                            <Point x={-3} y={-4} color="#64748b" />
                            <Point x={-3} y={4} color="#64748b" />
                            <Point x={3} y={-4} color="#64748b" />
                            <Point x={3} y={4} color="#64748b" />
                        </Mafs>

                        <h4>Example 2: Vertical Hyperbola</h4>

                        <ScrollMath math="\frac{y^2}{16}-\frac{x^2}{9}=1" display />

                        <p>
                            The center is <InlineMath math="(0,0)" />,
                            <InlineMath math="a=4" />, and
                            <InlineMath math="b=3" />. The hyperbola
                            opens upward and downward.
                        </p>

                        <Mafs viewBox={{ x: [-7, 7], y: [-8, 8] }} pan={false}>
                            <Coordinates.Cartesian />
                            <Plot.OfX
                                y={(x) => 4 * Math.sqrt(1 + x * x / 9)}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Plot.OfX
                                y={(x) => -4 * Math.sqrt(1 + x * x / 9)}
                                color="#3b82f6"
                                weight={3}
                            />
                            <Plot.OfX
                                y={(x) => 4 * x / 3}
                                color="#dc2626"
                                style="dashed"
                            />
                            <Plot.OfX
                                y={(x) => -4 * x / 3}
                                color="#dc2626"
                                style="dashed"
                            />
                            <Point x={0} y={0} color="#16a34a" />
                            <Point x={0} y={-4} color="#f59e0b" />
                            <Point x={0} y={4} color="#f59e0b" />
                            <Point x={0} y={-5} color="#a855f7" />
                            <Point x={0} y={5} color="#a855f7" />
                            <Point x={-3} y={-4} color="#64748b" />
                            <Point x={-3} y={4} color="#64748b" />
                            <Point x={3} y={-4} color="#64748b" />
                            <Point x={3} y={4} color="#64748b" />
                        </Mafs>

                        <ul>
                            <li><span style={{ color: "#16a34a" }}>Green:</span> Center.</li>
                            <li><span style={{ color: "#f59e0b" }}>Orange:</span> Vertices.</li>
                            <li><span style={{ color: "#a855f7" }}>Purple:</span> Foci.</li>
                            <li><span style={{ color: "#dc2626" }}>Red dashed lines:</span> Asymptotes.</li>
                            <li><span style={{ color: "#6b7280" }}>Gray:</span> Corners of the guide rectangle.</li>
                        </ul>
                    </div>

                    <PracticeSection
                        id="hyperbola-practice"
                        problems={[
                            {
                                prompt: <>Find the center, vertices, and foci of <InlineMath math="\displaystyle \frac{x^2}{25}-\frac{y^2}{144}=1" />.</>,
                                solution: <><ScrollMath math="a=5,\quad b=12,\quad c=13" display /><BoxedMath math="C=(0,0),\quad V=(\pm5,0),\quad F=(\pm13,0)" /></>,
                            },
                            {
                                prompt: <>Find the center, vertices, and foci of <InlineMath math="\displaystyle \frac{y^2}{36}-\frac{x^2}{28}=1" />.</>,
                                solution: <><ScrollMath math="a=6,\quad b=2\sqrt7,\quad c=8" display /><BoxedMath math="C=(0,0),\quad V=(0,\pm6),\quad F=(0,\pm8)" /></>,
                            },
                            {
                                prompt: <>Find the asymptotes of <InlineMath math="\displaystyle \frac{x^2}{16}-\frac{y^2}{9}=1" />.</>,
                                solution: <><ScrollMath math="y=\pm\frac{b}{a}x \quad" display /><BoxedMath math="\displaystyle y=\pm\frac{3}{4}x" /></>,
                            },
                            {
                                prompt: <>Find the center, vertices, foci, and asymptotes of <InlineMath math="\displaystyle \frac{(x-2)^2}{25}-\frac{(y+1)^2}{144}=1" />.</>,
                                solution: <><ScrollMath math="a=5,\quad b=12,\quad c=13" display /><ScrollMath className="boxed-math" math="\begin{aligned}C&=(2,-1)\\\\ V&=(-3,-1),(7,-1)\\\\ F&=(-11,-1),(15,-1)\\\\ y+1&=\pm\frac{12}{5}(x-2)\end{aligned}" /></>,
                            },
                            {
                                prompt: <>Find the equation of a horizontal hyperbola with center <InlineMath math="(0,0)" />, vertex <InlineMath math="(4,0)" />, and focus <InlineMath math="(5,0)" />.</>,
                                solution: <><ScrollMath math="a=4,\quad c=5,\quad b^2=25-16=9" display /><BoxedMath math="\displaystyle \frac{x^2}{16}-\frac{y^2}{9}=1" /></>,
                            },
                            {
                                prompt: <>Find the equation of a vertical hyperbola with center <InlineMath math="(1,2)" />, vertex <InlineMath math="(1,6)" />, and focus <InlineMath math="(1,7)" />.</>,
                                solution: <><ScrollMath math="a=4,\quad c=5,\quad b^2=25-16=9" display /><BoxedMath math="\displaystyle \frac{(y-2)^2}{16}-\frac{(x-1)^2}{9}=1" /></>,
                            },
                            {
                                prompt: <>Find the eccentricity of a hyperbola with <InlineMath math="a=6" /> and <InlineMath math="b=8" />.</>,
                                solution: <><ScrollMath math="c=\sqrt{36+64}=10" display /><BoxedMath math="\displaystyle e=\frac{10}{6}=\frac{5}{3}" /></>,
                            },
                            {
                                prompt: <>A hyperbola has center <InlineMath math="(0,0)" />, vertices <InlineMath math="(0,\pm3)" />, and foci <InlineMath math="(0,\pm5)" />. Find its equation and asymptotes.</>,
                                solution: <><ScrollMath math="a=3,\quad c=5,\quad b^2=25-9=16" display /><BoxedMath math="\displaystyle \frac{y^2}{9}-\frac{x^2}{16}=1" /></>,
                            },
                        ]}
                    />
                </section>

            </div>
        </>
    );
}