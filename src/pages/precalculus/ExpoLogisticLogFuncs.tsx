import { Coordinates, Mafs, Plot } from "mafs";
import { InlineMath } from "react-katex";

import TableOfContents, { type TocItem } from "../../components/ToC";
import PracticeSection from "../../components/PracticeSection";
import ScrollMath from "../../components/tex/ScrollMath";
import BoxedMath from "../../components/tex/BoxedMath";

const TOC: TocItem[] = [
    { id: "section1", title: "Exponential and Logistic Functions", subsections: [
            { id: "section1-1", title: "Exponential Functions" },
            { id: "section1-2", title: "Growth and Decay" },
            { id: "section1-3", title: "Transforming Exponential Functions" },
            { id: "section1-4", title: "The Natural Base e" },
            { id: "section1-5", title: "Exponential Functions and the Base e" },
            { id: "section1-6", title: "Logistic Growth Functions" },
    ] },
    { id: "section2", title: "Exponential and Logistic Modeling", subsections: [
            { id: "section2-1", title: "Exponential Population Models" },
            { id: "section2-2", title: "Finding Growth and Decay Rates" },
            { id: "section2-3", title: "Using Regression to Model Population" },
    ] }, {
        id: "section3",
        title: "Logarithmic Functions and Their Graphs",
        subsections: [
            { id: "section3-1", title: "Definition of Logarithms" },
            { id: "section3-2", title: "Common Logarithms" },
            { id: "section3-3", title: "Natural Logarithms" },
            { id: "section3-4", title: "Transforming Logarithmic Functions" },
            { id: "section3-5", title: "Measuring Decibels" },
    ] }, {
        id: "section4",
        title: "Properties of Logarithmic Functions",
        subsections: [
            { id: "section4-1", title: "Product, Quotient, and Power Rules" },
            { id: "section4-2", title: "Expanding and Condensing Logarithms" },
            { id: "section4-3", title: "Change of Base Formula" },
    ] }, {
        id: "section5",
        title: "Equation Solving and Modeling",
        subsections: [
            { id: "section5-1", title: "One-to-One Properties" },
            { id: "section5-2", title: "Solving Exponential Equations" },
            { id: "section5-3", title: "Solving Logarithmic Equations" },
            { id: "section5-4", title: "Orders of Magnitude" },
            { id: "section5-5", title: "Newton's Law of Cooling" },
            { id: "section5-6", title: "Regression Models and Logarithmic Re-expression" },
    ] }, { id: "section6", title: "Mathematics of Finance", subsections: [
            { id: "section6-1", title: "Interest Compounded Annually" },
            { id: "section6-2", title: "Compound Interest" },
            { id: "section6-3", title: "Annual Percentage Yield" },
            { id: "section6-4", title: "Present and Future Value of an Annuity" },
    ] },
];

export default function ExpoLogisticLogFuncs() {
    return (
        <>
            <h1>Exponential, Logistic, and Logarithmic Functions</h1>
            <p className="text-muted">
                This section will take a look into Exponential, Logistic, and Logarithmic Functions.
                These functions are considered transcendental functions, these are applied in areas
                such as growth & decay, restricted population growth, Richter scale, pH acidity, and
                decibel measurements.
            </p>

            <TableOfContents items={TOC} />
            <hr />

            <div className="d-flex flex-column gap-5">

                <section id="section1" className="mt-2">
                    <h2>Exponential and Logistic Functions</h2>

                    <div id="section1-1" className="mx-5">
                        <h3>Exponential Functions</h3>

                        <p>
                            An <strong>exponential function</strong> is a function in which
                            the variable appears in the exponent. Its general form is:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=ab^x" />
                        </div>

                        <ul>
                            <li><InlineMath math="a" /> is the initial value.</li>
                            <li><InlineMath math="b" /> is the base, where <InlineMath math="b>0" /> and <InlineMath math="b\neq1" />.</li>
                            <li><InlineMath math="x" /> is the exponent.</li>
                        </ul>

                        <h4>Identifying Exponential Functions</h4>

                        <p>
                            A function is exponential when the variable is in the exponent,
                            rather than being raised to a fixed power.
                        </p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center">
                                <thead>
                                    <tr>
                                        <th>Function</th>
                                        <th>Type</th>
                                        <th>Reason</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><ScrollMath math="f(x)=3(2)^x" /></td>
                                        <td>Exponential</td>
                                        <td>Variable is in the exponent.</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="f(x)=5x^2" /></td>
                                        <td>Polynomial</td>
                                        <td>Variable is the base.</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="f(x)=7(4)^x" /></td>
                                        <td>Exponential</td>
                                        <td>Variable is in the exponent.</td>
                                    </tr>
                                    <tr>
                                        <td><ScrollMath math="f(x)=2^3x" /></td>
                                        <td>Linear</td>
                                        <td>The exponent is constant.</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h4>Growth and Decay</h4>

                        <p>
                            Exponential functions can describe quantities that increase or
                            decrease by the same percentage over equal intervals.
                        </p>

                        <ul>
                            <li>
                                <strong>Exponential growth:</strong> The base is greater than
                                1, so the function increases.
                            </li>
                            <li>
                                <strong>Exponential decay:</strong> The base is between 0 and
                                1, so the function decreases.
                            </li>
                        </ul>

                        <div className="row g-3 my-3">
                            <div className="col-md-6">
                                <p className="text-center"><strong>Growth</strong></p>
                                <Mafs viewBox={{ x: [-3, 3], y: [0, 10] }} pan={false}>
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => 2 ** x} />
                                </Mafs>
                                <p className="text-center mt-3">
                                    <InlineMath math="f(x)=2^x" />
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p className="text-center"><strong>Decay</strong></p>
                                <Mafs viewBox={{ x: [-3, 3], y: [0, 10] }} pan={false}>
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => (0.5) ** x} />
                                </Mafs>
                                <p className="text-center mt-3">
                                    <InlineMath math="\displaystyle f(x)=\left(\frac{1}{2}\right)^x" />
                                </p>
                            </div>
                        </div>

                        <p>
                            A common model for exponential growth and decay is:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=a(1+r)^x" />
                            <br /><br />
                            <InlineMath math="f(x)=a(1-r)^x" />
                        </div>

                        <p>
                            Here, <InlineMath math="a" /> is the initial amount and{" "}
                            <InlineMath math="r" /> is the growth or decay rate written as a
                            decimal.
                        </p>

                        <h4>Transforming Exponential Functions</h4>

                        <p>
                            The graph of an exponential function can be shifted, reflected,
                            or stretched. A transformed exponential function can be written:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=a b^{x-h}+k" display />
                        </div>

                        <ul>
                            <li><InlineMath math="h" /> shifts the graph horizontally.</li>
                            <li><InlineMath math="k" /> shifts the graph vertically.</li>
                            <li>
                                <InlineMath math="a" /> stretches or compresses the graph
                                vertically. A negative value reflects it across the x-axis.
                            </li>
                        </ul>

                        <p>For example:</p>

                        <div className="text-center my-3">
                            <InlineMath math="f(x)=2^{x-1}+3" />
                        </div>

                        <p>
                            This shifts <InlineMath math="2^x" /> one unit right and three
                            units up. Its horizontal asymptote changes from{" "}
                            <InlineMath math="y=0" /> to <InlineMath math="y=3" />.
                        </p>

                        <h4>The Natural Base <InlineMath math="e" /></h4>

                        <p>
                            The number <InlineMath math="e" /> is an irrational number
                            approximately equal to:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="e\approx2.71828" />
                        </div>

                        <p>
                            It is called the <strong>natural base</strong> and is commonly
                            used in continuous growth and decay models.
                        </p>

                        <p>One way to define this number is with the limit:</p>

                        <div className="text-center my-3">
                            <InlineMath math="e=\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n" />
                        </div>

                        <h4>Theorem: Exponential Functions and the Base <InlineMath math="e" /></h4>

                        <p>
                            Any exponential function with a positive base can be rewritten
                            using the natural base:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="b^x=e^{x\ln b}" />
                        </div>

                        <p>
                            This means that exponential functions can be expressed using <InlineMath math="e" /> and
                            the natural logarithm. In particular, the function <InlineMath math="e^x" /> has the useful property
                            that its rate of change is equal to its current value.
                        </p>

                        <h4>Logistic Growth Functions</h4>

                        <p>
                            Exponential growth assumes that a quantity can continue growing
                            without limit. In real situations, resources or space may be
                            limited.
                        </p>

                        <p>
                            A <strong>logistic growth function</strong> models growth that
                            begins slowly, speeds up, and eventually slows as it approaches
                            a maximum limit called the <strong>carrying capacity</strong>.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="P(t)=\frac{L}{1+ae^{-kt}}" display />
                        </div>

                        <ul>
                            <li><InlineMath math="L" /> is the carrying capacity.</li>
                            <li><InlineMath math="a" /> determines the initial position of the curve.</li>
                            <li><InlineMath math="k" /> controls the growth rate.</li>
                            <li><InlineMath math="t" /> is time.</li>
                        </ul>

                        <p>For example, consider:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="P(t)=\frac{1000}{1+9e^{-0.02t}}" display />
                        </div>

                        <p>
                            The population approaches 1000 as time increases, but it does
                            not exceed that limit in this model
                        </p>

                        <div className="my-3">
                            <div className="mx-auto">
                                <Mafs
                                    viewBox={{ x: [0, 200], y: [-250, 1250] }}
                                    pan={false}
                                >
                                    <Coordinates.Cartesian
                                        yAxis={{ lines: 500, subdivisions: 4 }}
                                        xAxis={{ lines: 500, subdivisions: 4 }}
                                    />
                                    <Plot.OfX
                                        color="#de2222"
                                        y={(t) => 1000 / (1 + 9 * Math.exp(-0.02 * t))}
                                    />
                                </Mafs>
                            </div>

                            <div className="text-center mt-2">
                                <ScrollMath math="P(t)=\frac{1000}{1+9e^{-0.02t}}" display />
                            </div>
                        </div>

                        <PracticeSection
                            id="exponential-functions-practice"
                            problems={[
                                {
                                    prompt: <>Identify whether <ScrollMath math="f(x)=4(3)^x" /> is exponential.</>,
                                    solution: <>Yes. The variable is in the exponent.</>,
                                },
                                {
                                    prompt: <>Is <ScrollMath math="f(x)=6x^3" /> an exponential function?</>,
                                    solution: <>No. It is a polynomial function because the variable is raised to a fixed power.</>,
                                },
                                {
                                    prompt: <>Determine whether <ScrollMath math="f(x)=5(1.2)^x" /> represents growth or decay.</>,
                                    solution: <>Growth, because the base 1.2 is greater than 1.</>,
                                },
                                {
                                    prompt: <>Determine whether <ScrollMath math="f(x)=8(0.7)^x" /> represents growth or decay.</>,
                                    solution: <>Decay, because the base 0.7 is between 0 and 1.</>,
                                },
                                {
                                    prompt: <>Describe the transformations of <ScrollMath math="f(x)=3^{x+2}-4" />.</>,
                                    solution: <>Shift left 2 units and down 4 units.</>,
                                },
                                {
                                    prompt: <>Approximate the value of <InlineMath math="e" /> to three decimal places.</>,
                                    solution: <><InlineMath math="e\approx2.718" /></>,
                                },
                                {
                                    prompt: <>What does the carrying capacity represent in a logistic model?</>,
                                    solution: <>The maximum population or quantity that the environment can support in the model.</>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section2" className="mt-2">
                    <h2>Exponential and Logistic Modeling</h2>

                    <div id="section2-1" className="mx-5">
                        <h3>Exponential Population Models</h3>

                        <p>
                            Exponential models can describe populations that grow or decay
                            by a constant percentage over equal time intervals.
                        </p>

                        <p>A common population growth model is:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="P(t)=P_0(1+r)^t" />
                        </div>

                        <ul>
                            <li><ScrollMath math="P_0" /> is the initial population.</li>
                            <li><InlineMath math="r" /> is the growth rate as a decimal.</li>
                            <li><InlineMath math="t" /> is the elapsed time.</li>
                        </ul>

                        <p>
                            For exponential decay, use a negative rate:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="P(t)=P_0(1-r)^t" />
                        </div>

                        <h4>Example: Population Growth</h4>

                        <p>
                            A town has a population of 5,000 people and grows by 3% each year.
                            Estimate its population after 10 years.
                        </p>

                        <p><strong>Step 1:</strong> Identify the values.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="P_0=5000,\quad r=0.03,\quad t=10" />
                        </div>

                        <p><strong>Step 2:</strong> Substitute into the model.</p>

                        <div className="text-center my-3">
                            <InlineMath math="P(10)=5000(1.03)^{10}" />
                        </div>

                        <p><strong>Step 3:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <InlineMath math="P(10)\approx6720" />
                        </div>

                        <p>
                            The estimated population after 10 years is approximately
                            6,720 people.
                        </p>
                    </div>

                    <div id="section2-2" className="mx-5">
                        <h3>Finding Growth and Decay Rates</h3>

                        <p>
                            When the initial and final amounts are known, the growth or
                            decay rate can be found by solving the exponential model.
                        </p>

                        <p>Start with:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="P(t)=P_0(1+r)^t" />
                        </div>

                        <p>
                            Divide by the initial amount, take the appropriate root, and
                            isolate the rate:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="r=\left(\frac{P(t)}{P_0}\right)^{1/t}-1" display />
                        </div>

                        <h4>Example: Finding a Growth Rate</h4>

                        <p>
                            A population increases from 2,000 to 2,500 over 5 years.
                            Find its average annual growth rate, assuming exponential growth.
                        </p>

                        <p><strong>Step 1:</strong> Substitute the known values.</p>

                        <div className="text-center my-3">
                            <InlineMath math="2500=2000(1+r)^5" />
                        </div>

                        <p><strong>Step 2:</strong> Divide by 2,000.</p>

                        <div className="text-center my-3">
                            <InlineMath math="1.25=(1+r)^5" />
                        </div>

                        <p><strong>Step 3:</strong> Take the fifth root.</p>

                        <div className="text-center my-3">
                            <InlineMath math="1+r=1.25^{1/5}" />
                        </div>

                        <p><strong>Step 4:</strong> Solve for the rate.</p>

                        <div className="text-center my-3">
                            <InlineMath math="r\approx0.0456=4.56\%" />
                        </div>

                        <p>
                            The average annual growth rate is approximately 4.56%.
                        </p>

                        <h4>Continuous Growth and Decay</h4>

                        <p>
                            When growth or decay happens continuously, use the model:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="P(t)=P_0e^{kt}" />
                        </div>

                        <ul>
                            <li><InlineMath math="k>0" /> represents continuous growth.</li>
                            <li><InlineMath math="k<0" /> represents continuous decay.</li>
                        </ul>

                        <p>
                            The continuous rate can be found using:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="k=\frac{\ln(P(t)/P_0)}{t}" display />
                        </div>
                    </div>

                    <div id="section2-3" className="mx-5">
                        <h3>Using Regression to Model Population</h3>

                        <p>
                            When population data is collected over several years, exponential
                            regression can be used to find a function that best fits the data.
                        </p>

                        <p>A typical regression model has the form:</p>

                        <div className="text-center my-3">
                            <InlineMath math="P(t)=ab^t" />
                        </div>

                        <p>
                            The regression process estimates the values of{" "}
                            <InlineMath math="a" /> and <InlineMath math="b" /> using the
                            observed data.
                        </p>

                        <h4>Example</h4>

                        <p>Suppose a town records the following population data:</p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center">
                                <thead>
                                    <tr>
                                        <th>Years</th>
                                        <th>Population</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>0</td><td>1,000</td></tr>
                                    <tr><td>1</td><td>1,080</td></tr>
                                    <tr><td>2</td><td>1,166</td></tr>
                                    <tr><td>3</td><td>1,260</td></tr>
                                    <tr><td>4</td><td>1,360</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <p>
                            An exponential regression model for these values is approximately:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="P(t)=1000(1.08)^t" />
                        </div>

                        <p>
                            The model estimates an initial population of 1,000 and an annual
                            growth rate of 8%.
                        </p>

                        <p>
                            Once the model is found, it can be used to estimate population
                            values for years that were not included in the original data.
                            Predictions far beyond the collected data should be treated
                            cautiously.
                        </p>

                        <PracticeSection
                            id="exponential-modeling-practice"
                            problems={[
                                {
                                    prompt: <>A population of 3,000 grows by 2% each year. Write an exponential model.</>,
                                    solution: <><ScrollMath math="P(t)=3000(1.02)^t" /></>,
                                },
                                {
                                    prompt: <>A population of 8,000 decreases by 5% each year. Write a decay model.</>,
                                    solution: <><ScrollMath math="P(t)=8000(0.95)^t" /></>,
                                },
                                {
                                    prompt: <>A population of 1,000 grows by 10% each year. Find the population after 2 years.</>,
                                    solution: <><ScrollMath math="P(2)=1000(1.10)^2=1210" /> people.</>,
                                },
                                {
                                    prompt: <>A population increases from 500 to 605 in 2 years. Find the annual growth rate.</>,
                                    solution: <><ScrollMath math="r=(605/500)^{1/2}-1=0.10" />, or 10%.</>,
                                },
                                {
                                    prompt: <>What does the value of <InlineMath math="a" /> represent in an exponential regression model <ScrollMath math="P(t)=ab^t" />?</>,
                                    solution: <>The estimated initial population.</>,
                                },
                                {
                                    prompt: <>What does a base of 0.92 represent in an exponential population model?</>,
                                    solution: <>A yearly decay rate of 8%.</>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section3" className="mt-2">
                    <h2>Logarithmic Functions and Their Graphs</h2>

                    <div id="section3-1" className="mx-5">
                        <h3>Definition of Logarithms</h3>

                        <p>
                            A <strong>logarithm</strong> tells us what exponent is needed
                            to raise a base to obtain a particular number.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b(x)=y \iff b^y=x" display />
                        </div>

                        <p>
                            In this expression, <InlineMath math="b" /> is the base, <InlineMath math="x" /> is the argument, and <InlineMath math="y" /> is the exponent.
                        </p>

                        <h4>Changing Between Logarithmic and Exponential Form</h4>

                        <p>For example, the logarithmic equation:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_2(8)=3" />
                        </div>

                        <p>Can be rewritten in exponential form:</p>

                        <div className="text-center my-3">
                            <InlineMath math="2^3=8" />
                        </div>

                        <p>Another example:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_5(25)=2 \iff 5^2=25" />
                        </div>

                        <h4>Properties of Logarithms</h4>

                        <p>Some basic logarithm properties follow directly from exponents:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b(1)=0" display />
                            <br /><br />
                            <ScrollMath math="\log_b(b)=1" display />
                            <br /><br />
                            <ScrollMath math="\log_b(b^x)=x" display/>
                            <br /><br />
                            <ScrollMath math="b^{\log_b(x)}=x" display/>
                        </div>

                        <p>
                            Remember that the base must be positive and not equal to 1,
                            and the argument must be positive.
                        </p>

                        <h4>Evaluating Logarithmic Expressions</h4>

                        <p>To evaluate a logarithm, ask what exponent produces the argument.</p>

                        <p>Example:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_3(81)=?" />
                        </div>

                        <p>Since:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="3^4=81" display />
                        </div>

                        <p>We get:</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{\log_3(81)=4}" />
                        </div>
                    </div>

                    <div id="section3-2" className="mx-5">
                        <h3>Common Logarithms</h3>

                        <p>
                            A <strong>common logarithm</strong> is a logarithm with base 10.
                            The base is usually omitted from its notation.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log(x)=\log_{10}(x)" display />
                        </div>

                        <h4>Properties of Common Logarithms</h4>

                        <div className="text-center my-3">
                            <InlineMath math="\log(1)=0" />
                            <br /><br />
                            <InlineMath math="\log(10)=1" />
                            <br /><br />
                            <InlineMath math="\log(10^x)=x" />
                        </div>

                        <h4>Evaluating Common Logarithms</h4>

                        <p>Example:</p>

                        <div className="text-center my-3">
                            <InlineMath math="\log(1000)" />
                        </div>

                        <p>
                            Since <InlineMath math="10^3=1000" />, the answer is:
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="{\log(1000)=3}" />
                        </div>

                        <p>
                            Some logarithms do not have simple integer answers. These can
                            be evaluated using a calculator.
                        </p>

                        <h4>Solving Common Logarithmic Equations</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <InlineMath math="\log(x)=2" />
                        </div>

                        <p><strong>Step 1:</strong> Rewrite in exponential form.</p>

                        <div className="text-center my-3">
                            <InlineMath math="10^2=x" />
                        </div>

                        <p><strong>Step 2:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{x=100}" />
                        </div>
                    </div>

                    <div id="section3-3" className="mx-5">
                        <h3>Natural Logarithms</h3>

                        <p>
                            A <strong>natural logarithm</strong> is a logarithm with base{" "}
                            <InlineMath math="e" />, where <InlineMath math="e\approx2.71828" />.
                            It is written using the notation <InlineMath math="\ln(x)" />.
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="\ln(x)=\log_e(x)" />
                        </div>

                        <h4>Properties of Natural Logarithms</h4>

                        <div className="text-center my-3">
                            <InlineMath math="\ln(1)=0" />
                            <br /><br />
                            <InlineMath math="\ln(e)=1" />
                            <br /><br />
                            <InlineMath math="\ln(e^x)=x" />
                            <br /><br />
                            <InlineMath math="e^{\ln(x)}=x" />
                        </div>

                        <h4>Evaluating Natural Logarithms</h4>

                        <p>Example:</p>

                        <div className="text-center my-3">
                            <InlineMath math="\ln(e^3)" />
                        </div>

                        <p>
                            Since the natural logarithm and exponential function with base{" "}
                            <InlineMath math="e" /> are inverses:
                        </p>

                        <div className="text-center my-3">
                            <BoxedMath math="{\ln(e^3)=3}" />
                        </div>

                        <h4>Solving Natural Logarithmic Equations</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <InlineMath math="\ln(x)=3" />
                        </div>

                        <p><strong>Step 1:</strong> Rewrite in exponential form.</p>

                        <div className="text-center my-3">
                            <InlineMath math="e^3=x" />
                        </div>

                        <p><strong>Step 2:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{x=e^3\approx20.086}" />
                        </div>
                    </div>

                    <div id="section3-4" className="mx-5">
                        <h3>Transforming Logarithmic Functions</h3>

                        <p>
                            The parent logarithmic function is:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=\log_b(x)" />
                        </div>

                        <p>
                            A transformed logarithmic function can be written as:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="f(x)=a\log_b(x-h)+k" />
                        </div>

                        <ul>
                            <li><InlineMath math="h" /> shifts the graph horizontally.</li>
                            <li><InlineMath math="k" /> shifts the graph vertically.</li>
                            <li>
                                <InlineMath math="a" /> stretches or compresses the graph
                                vertically. A negative value reflects it across the x-axis.
                            </li>
                        </ul>

                        <p>
                            For example, <ScrollMath math="f(x)=\log_2(x-3)+2" /> shifts
                            the parent graph 3 units right and 2 units up.
                        </p>

                        <p>
                            The vertical asymptote also shifts from <InlineMath math="x=0" /> to <InlineMath math="x=3" />.
                        </p>

                        <div className="row g-3 my-3">
                            <div className="col-md-6">
                                <p className="text-center"><strong>Parent Function</strong></p>
                                <Mafs viewBox={{ x: [-2, 8], y: [-4, 4] }} pan={false}>
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => Math.log2(x)} />
                                </Mafs>
                                <p className="text-center">
                                    <ScrollMath math="f(x)=\log_2(x)" />
                                </p>
                            </div>
                            <div className="col-md-6">
                                <p className="text-center"><strong>Transformed Function</strong></p>
                                <Mafs viewBox={{ x: [-2, 8], y: [-4, 4] }} pan={false}>
                                    <Coordinates.Cartesian />
                                    <Plot.OfX y={(x) => Math.log2(x - 3) + 2} />
                                </Mafs>
                                <p className="text-center">
                                    <ScrollMath math="f(x)=\log_2(x-3)+2" />
                                </p>
                            </div>
                        </div>
                    </div>

                    <div id="section3-5" className="mx-5">
                        <h3>Measuring Decibels</h3>

                        <p>
                            Logarithms are useful for measuring quantities that can vary
                            across a very large range. One example is sound intensity.
                        </p>

                        <p>
                            Sound intensity levels are measured in <strong>decibels (dB)</strong>.
                            A common formula is:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\beta=10\log\left(\frac{I}{I_0}\right)" display />
                        </div>

                        <ul>
                            <li><ScrollMath math="\beta" /> is the sound level in decibels.</li>
                            <li><ScrollMath math="I" /> is the sound intensity.</li>
                            <li><ScrollMath math="I_0" /> is the reference intensity.</li>
                        </ul>

                        <h4>Example</h4>

                        <p>
                            A sound has an intensity 1,000 times greater than the reference
                            intensity. Find its decibel level.
                        </p>

                        <p><strong>Step 1:</strong> Substitute into the formula.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\beta=10\log(1000)" />
                        </div>

                        <p><strong>Step 2:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\beta=10(3)=30\text{ dB}" />
                        </div>

                        <PracticeSection
                            id="logarithmic-functions-practice"
                            problems={[
                                {
                                    prompt: <>Rewrite <ScrollMath math="2^5=32" /> in logarithmic form.</>,
                                    solution: <><ScrollMath math="\log_2(32)=5" /></>,
                                },
                                {
                                    prompt: <>Rewrite <ScrollMath math="\log_3(81)=4" /> in exponential form.</>,
                                    solution: <><ScrollMath math="3^4=81" /></>,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\log_2(16)" />.</>,
                                    solution: <><InlineMath math="4" />, because <ScrollMath math="2^4=16" />.</>,
                                },
                                {
                                    prompt: <>Evaluate <InlineMath math="\log(10000)" />.</>,
                                    solution: <><InlineMath math="4" /></>,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\ln(e^5)" />.</>,
                                    solution: <><InlineMath math="5" /></>,
                                },
                                {
                                    prompt: <>Solve <InlineMath math="\log(x)=3" />.</>,
                                    solution: <><ScrollMath math="x=10^3=1000" /></>,
                                },
                                {
                                    prompt: <>Solve <InlineMath math="\ln(x)=2" />.</>,
                                    solution: <><InlineMath math="x=e^2" /></>,
                                },
                                {
                                    prompt: <>Describe the transformations of <ScrollMath math="f(x)=\log_2(x+4)-1" />.</>,
                                    solution: <>Shift left 4 units and down 1 unit.</>,
                                },
                                {
                                    prompt: <>Find the decibel level when <ScrollMath math="I/I_0=100" />.</>,
                                    solution: <><ScrollMath math="\beta=10\log(100)=20\text{ dB}" /></>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section4" className="mt-2">
                    <h2>Properties of Logarithmic Functions</h2>

                    <div id="section4-1" className="mx-5">
                        <h3>Product, Quotient, and Power Rules</h3>

                        <p>
                            Logarithms have several properties that allow us to rewrite
                            expressions into simpler forms.
                        </p>

                        <h4>Product Rule</h4>

                        <p>
                            The logarithm of a product is equal to the sum of the logarithms.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b(MN)=\log_b(M)+\log_b(N)" />
                        </div>

                        <p>Example:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_2(8\cdot4)=\log_2(8)+\log_2(4)" />
                            <br /><br />
                            <InlineMath math="=3+2=5" />
                        </div>

                        <h4>Quotient Rule</h4>

                        <p>
                            The logarithm of a quotient is equal to the difference of the
                            logarithms.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b\left(\frac{M}{N}\right)=\log_b(M)-\log_b(N)" display />
                        </div>

                        <p>Example:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_3\left(\frac{81}{9}\right)=\log_3(81)-\log_3(9)" display />
                            <br /><br />
                            <InlineMath math="=4-2=2" />
                        </div>

                        <h4>Power Rule</h4>

                        <p>
                            The exponent of an argument can be moved in front of the logarithm.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b(M^p)=p\log_b(M)" display />
                        </div>

                        <p>Example:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_2(8^2)=2\log_2(8)=2(3)=6" display />
                        </div>
                    </div>

                    <div id="section4-2" className="mx-5">
                        <h3>Expanding and Condensing Logarithms</h3>

                        <p>
                            <strong>Expanding</strong> means rewriting one logarithm as
                            multiple logarithms. <strong>Condensing</strong> means combining
                            multiple logarithms into one.
                        </p>

                        <h4>Expanding Logarithms</h4>

                        <p>Expand the following expression:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log\left(\frac{x^3y}{z^2}\right)" display />
                        </div>

                        <p><strong>Step 1:</strong> Use the quotient rule.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log(x^3y)-\log(z^2)" display />
                        </div>

                        <p><strong>Step 2:</strong> Use the product rule.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log(x^3)+\log(y)-\log(z^2)" display />
                        </div>

                        <p><strong>Step 3:</strong> Use the power rule.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{3\log(x)+\log(y)-2\log(z)}" />
                        </div>

                        <h4>Condensing Logarithms</h4>

                        <p>Condense the following expression:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="2\log(x)+\log(y)-\log(z)" display />
                        </div>

                        <p><strong>Step 1:</strong> Move coefficients into exponents.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log(x^2)+\log(y)-\log(z)" display />
                        </div>

                        <p><strong>Step 2:</strong> Use the product rule.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log(x^2y)-\log(z)" display />
                        </div>

                        <p><strong>Step 3:</strong> Use the quotient rule.</p>

                        <div className="text-center my-3">
                            <BoxedMath className="pt-3" math="{\log\left(\frac{x^2y}{z}\right)}" />
                        </div>
                    </div>

                    <div id="section4-3" className="mx-5">
                        <h3>Change of Base Formula</h3>

                        <p>
                            The change of base formula allows us to rewrite a logarithm
                            using a different base. This is especially useful when a
                            calculator does not have a button for the original base.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b(x)=\frac{\log(x)}{\log(b)}" display />
                        </div>

                        <p>
                            We can also use natural logarithms:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b(x)=\frac{\ln(x)}{\ln(b)}" display />
                        </div>

                        <h4>Example</h4>

                        <p>Evaluate <ScrollMath math="\log_2(10)" /> using a calculator.</p>

                        <p><strong>Step 1:</strong> Apply the change of base formula.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_2(10)=\frac{\log(10)}{\log(2)}" display />
                        </div>

                        <p><strong>Step 2:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{\log_2(10)\approx3.322}" />
                        </div>

                        <PracticeSection
                            id="logarithm-properties-practice"
                            problems={[
                                {
                                    prompt: <>Expand <ScrollMath math="\log_2(xy)" />.</>,
                                    solution: <><ScrollMath math="\log_2(x)+\log_2(y)" /></>,
                                },
                                {
                                    prompt: <>Expand <ScrollMath math="\log_3(x^4)" />.</>,
                                    solution: <><ScrollMath math="4\log_3(x)" /></>,
                                },
                                {
                                    prompt: <>Expand <ScrollMath math="\log\left(\frac{x}{y}\right)" />.</>,
                                    solution: <><ScrollMath math="\log(x)-\log(y)" /></>,
                                },
                                {
                                    prompt: <>Condense <ScrollMath math="\log_2(x)+\log_2(y)" />.</>,
                                    solution: <><ScrollMath math="\log_2(xy)" /></>,
                                },
                                {
                                    prompt: <>Condense <ScrollMath math="3\ln(x)-\ln(y)" />.</>,
                                    solution: <><ScrollMath math="\ln\left(\frac{x^3}{y}\right)" /></>,
                                },
                                {
                                    prompt: <>Condense <ScrollMath math="2\log(x)+3\log(y)" />.</>,
                                    solution: <><ScrollMath math="\log(x^2y^3)" /></>,
                                },
                                {
                                    prompt: <>Use change of base to rewrite <ScrollMath math="\log_5(12)" /> using common logarithms.</>,
                                    solution: <><ScrollMath math="\frac{\log(12)}{\log(5)}" /></>,
                                },
                                {
                                    prompt: <>Evaluate <ScrollMath math="\log_3(10)" /> to three decimal places.</>,
                                    solution: <><ScrollMath math="\frac{\log(10)}{\log(3)}\approx2.096" /></>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section5" className="mt-2">
                    <h2>Equation Solving and Modeling</h2>

                    <div id="section5-1" className="mx-5">
                        <h3>One-to-One Properties of Exponential and Logarithmic Functions</h3>

                        <p>
                            Exponential and logarithmic functions are <strong>one-to-one</strong>.
                            This means that each output corresponds to exactly one input.
                            As a result, equal outputs must have equal inputs.
                        </p>

                        <p>For exponential functions:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="b^u=b^v \rightarrow u=v" display />
                        </div>

                        <p>For logarithmic functions:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_b(u)=\log_b(v)\rightarrow u=v" display />
                        </div>

                        <h4>Example</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="2^{x+1}=2^5" display/>
                        </div>

                        <p>Since the bases are equal, set the exponents equal:</p>

                        <div className="text-center my-3">
                            <InlineMath math="x+1=5" />
                            <br /><br />
                            <BoxedMath math="{x=4}" />
                        </div>
                    </div>

                    <div id="section5-2" className="mx-5">
                        <h3>Solving Exponential Equations</h3>

                        <p>
                            When the bases of an exponential equation cannot easily be made
                            equal, logarithms can be used to solve for the variable.
                        </p>

                        <h4>Example</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="3^x=20" />
                        </div>

                        <p><strong>Step 1:</strong> Take the logarithm of both sides.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log(3^x)=\log(20)" display />
                        </div>

                        <p><strong>Step 2:</strong> Apply the power rule.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x\log(3)=\log(20)" display />
                        </div>

                        <p><strong>Step 3:</strong> Divide to isolate x.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x=\frac{\log(20)}{\log(3)}" display />
                        </div>

                        <p><strong>Step 4:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{x\approx2.727}" />
                        </div>
                    </div>

                    <div id="section5-3" className="mx-5">
                        <h3>Solving Logarithmic Equations</h3>

                        <p>
                            Logarithmic equations can often be solved by rewriting them
                            in exponential form or by using the one-to-one property.
                            Always check that the arguments of logarithms are positive.
                        </p>

                        <h4>Example</h4>

                        <p>Solve:</p>

                        <div className="text-center my-3">
                            <ScrollMath math="\log_2(x+1)=3" />
                        </div>

                        <p><strong>Step 1:</strong> Rewrite in exponential form.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x+1=2^3" />
                        </div>

                        <p><strong>Step 2:</strong> Solve for x.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="x+1=8" />
                            <br /><br />
                            <BoxedMath math="{x=7}" />
                        </div>

                        <p>
                            Since <InlineMath math="x+1=8" /> is positive, the solution
                            is valid.
                        </p>
                    </div>

                    <div id="section5-4" className="mx-5">
                        <h3>Orders of Magnitude</h3>

                        <p>
                            An <strong>order of magnitude</strong> describes the approximate
                            size of a number using powers of 10. It is useful when comparing
                            quantities that differ greatly in size.
                        </p>

                        <p>For example:</p>

                        <div className="text-center my-3">
                            <InlineMath math="100=10^2" />
                            <br /><br />
                            <InlineMath math="1000=10^3" />
                            <br /><br />
                            <InlineMath math="100000=10^5" />
                        </div>

                        <p>
                            The number 100,000 is three orders of magnitude larger than 100,
                            because:
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="\displaystyle \frac{10^5}{10^2}=10^3=1000" display />
                        </div>

                        <p>
                            In general, if two quantities have orders of magnitude{" "}
                            <InlineMath math="m" /> and <InlineMath math="n" />, their ratio
                            is a power of 10:
                        </p>

                        <div className="text-center my-3">
                            <InlineMath math="10^{m-n}" />
                        </div>
                    </div>

                    <div id="section5-5" className="mx-5">
                        <h3>Newton's Law of Cooling</h3>

                        <p>
                            <strong>Newton's Law of Cooling</strong> describes how an object's
                            temperature changes as it approaches the surrounding temperature.
                            The temperature difference decreases exponentially over time.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="T(t)=T_s+(T_0-T_s)e^{-kt}" display />
                        </div>

                        <ul>
                            <li><ScrollMath math="T(t)" /> is the object's temperature after time t.</li>
                            <li><ScrollMath math="T_s" /> is the surrounding temperature.</li>
                            <li><ScrollMath math="T_0" /> is the initial temperature.</li>
                            <li><ScrollMath math="k" /> is a positive cooling constant.</li>
                            <li><ScrollMath math="t" /> is elapsed time.</li>
                        </ul>

                        <h4>Example</h4>

                        <p>
                            A cup of coffee begins at 90°C in a room at 20°C. Its cooling
                            constant is 0.1 per minute. Find its temperature after 10 minutes.
                        </p>

                        <p><strong>Step 1:</strong> Identify the values.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="T_0=90,\quad T_s=20,\quad k=0.1,\quad t=10" />
                        </div>

                        <p><strong>Step 2:</strong> Substitute into the model.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="T(10)=20+(90-20)e^{-0.1(10)}" />
                        </div>

                        <p><strong>Step 3:</strong> Simplify and evaluate.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="T(10)=20+70e^{-1}" />
                            <br /><br />
                            <BoxedMath math="{T(10)\approx45.75^\circ\text{C}}" />
                        </div>

                        <p>
                            The coffee is approximately 45.75°C after 10 minutes.
                        </p>

                        <div className="text-center my-3">
                            <Mafs viewBox={{ x: [0, 30], y: [-5, 100] }} pan={false}>
                                <Coordinates.Cartesian yAxis={{ lines: 10, subdivisions: 4 }} xAxis={{ lines: 25, subdivisions: 4 }} />
                                <Plot.OfX y={(t) => 20 + 70 * Math.exp(-0.1 * t)} />
                            </Mafs>
                            <p>
                                <ScrollMath math="T(t)=20+70e^{-0.1t}" display />
                            </p>
                        </div>

                        <p>
                            Notice that the temperature approaches 20°C, the surrounding
                            temperature, but does not reach it in this model.
                        </p>
                    </div>

                    <div id="section5-6" className="mx-5">
                        <h3>Regression Models Related by Logarithmic Re-expression</h3>

                        <p>
                            Sometimes data does not appear linear when graphed. Taking
                            logarithms of the variables can reveal a linear relationship
                            and allow us to use linear regression.
                        </p>

                        <h4>Exponential Model</h4>

                        <p>Start with the exponential model:</p>

                        <div className="text-center my-3">
                            <InlineMath math="y=ab^x" />
                        </div>

                        <p>Take the logarithm of both sides:</p>

                        <div className="text-center my-3">
                            <InlineMath math="\log(y)=\log(a)+x\log(b)" />
                        </div>

                        <p>
                            This has the form of a linear equation, where{" "}
                            <InlineMath math="\log(y)" /> is related linearly to{" "}
                            <InlineMath math="x" />.
                        </p>

                        <h4>Power Model</h4>

                        <p>Start with the power model:</p>

                        <div className="text-center my-3">
                            <InlineMath math="y=ax^b" />
                        </div>

                        <p>Take the logarithm of both sides:</p>

                        <div className="text-center my-3">
                            <InlineMath math="\log(y)=\log(a)+b\log(x)" />
                        </div>

                        <p>
                            This is linear when plotting <InlineMath math="\log(y)" /> against{" "}
                            <InlineMath math="\log(x)" />.
                        </p>

                        <p>
                            These transformations allow us to fit a linear regression model
                            to data that follows an exponential or power relationship.
                            The resulting equation can then be converted back to its
                            original form.
                        </p>

                        <PracticeSection
                            id="equation-solving-modeling-practice"
                            problems={[
                                {
                                    prompt: <>Solve <ScrollMath math="5^x=5^3" />.</>,
                                    solution: <><InlineMath math="x=3" /></>,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="2^x=12" />. Round to three decimal places.</>,
                                    solution: <><ScrollMath math="x=\frac{\log(12)}{\log(2)}\approx3.585" /></>,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\log_3(x)=2" />.</>,
                                    solution: <><ScrollMath math="x=3^2=9" /></>,
                                },
                                {
                                    prompt: <>Solve <ScrollMath math="\ln(x+2)=1" />.</>,
                                    solution: <><ScrollMath math="x+2=e,\quad x=e-2" /></>,
                                },
                                {
                                    prompt: <>How many orders of magnitude separate <ScrollMath math="10^6" /> and <ScrollMath math="10^2" />?</>,
                                    solution: <>Four orders of magnitude.</>,
                                },
                                {
                                    prompt: <>What temperature does an object approach according to Newton's Law of Cooling?</>,
                                    solution: <>The surrounding temperature, <ScrollMath math="T_s" />.</>,
                                },
                                {
                                    prompt: <>Rewrite <ScrollMath math="y=5(2)^x" /> as a linear relationship using logarithms.</>,
                                    solution: <><ScrollMath math="\log(y)=\log(5)+x\log(2)" /></>,
                                },
                            ]}
                        />
                    </div>
                </section>


                <section id="section6" className="mt-2">
                    <h2>Mathematics of Finance</h2>

                    <div id="section6-1" className="mx-5">
                        <h3>Interest Compounded Annually</h3>

                        <p>
                            <strong>Compound interest</strong> is interest earned on both
                            the original principal and the interest that has already been
                            added. When interest is compounded annually, it is calculated
                            and added once per year.
                        </p>

                        <p>The compound interest formula is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="A=P(1+r)^t" />
                        </div>

                        <ul>
                            <li><InlineMath math="A" /> is the final amount.</li>
                            <li><InlineMath math="P" /> is the initial principal.</li>
                            <li><InlineMath math="r" /> is the annual interest rate as a decimal.</li>
                            <li><InlineMath math="t" /> is the number of years.</li>
                        </ul>

                        <h4>Example</h4>

                        <p>
                            You deposit $1,000 into an account earning 5% interest compounded
                            annually. How much will be in the account after 3 years?
                        </p>

                        <p><strong>Step 1:</strong> Identify the values.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="P=1000,\quad r=0.05,\quad t=3" />
                        </div>

                        <p><strong>Step 2:</strong> Substitute into the formula.</p>

                        <div className="text-center my-3">
                            <InlineMath math="A=1000(1.05)^3" />
                        </div>

                        <p><strong>Step 3:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{A=\$1157.63}" />
                        </div>
                    </div>

                    <div id="section6-2" className="mx-5">
                        <h3>Compound Interest: Multiple Compounding Periods</h3>

                        <p>
                            Interest can be compounded more frequently than once per year.
                            For example, an account may compound monthly, quarterly, or daily.
                        </p>

                        <p>The compound interest formula becomes:</p>

                        <div className="text-center my-3">
                            <InlineMath math="A=P\left(1+\frac{r}{n}\right)^{nt}" />
                        </div>

                        <ul>
                            <li><InlineMath math="P" /> is the principal.</li>
                            <li><InlineMath math="r" /> is the annual interest rate.</li>
                            <li><InlineMath math="n" /> is the number of compounding periods per year.</li>
                            <li><InlineMath math="t" /> is the number of years.</li>
                        </ul>

                        <p>Common compounding frequencies include:</p>

                        <div className="table-responsive">
                            <table className="table table-bordered text-center">
                                <thead>
                                    <tr>
                                        <th>Frequency</th>
                                        <th>Periods per Year (n)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>Annually</td><td>1</td></tr>
                                    <tr><td>Semiannually</td><td>2</td></tr>
                                    <tr><td>Quarterly</td><td>4</td></tr>
                                    <tr><td>Monthly</td><td>12</td></tr>
                                    <tr><td>Daily</td><td>365</td></tr>
                                </tbody>
                            </table>
                        </div>

                        <h4>Example: Monthly Compounding</h4>

                        <p>
                            You deposit $2,000 into an account earning 6% annual interest,
                            compounded monthly. Find the amount after 4 years.
                        </p>

                        <p><strong>Step 1:</strong> Identify the values.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="P=2000,\quad r=0.06,\quad n=12,\quad t=4" />
                        </div>

                        <p><strong>Step 2:</strong> Substitute into the formula.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="A=2000\left(1+\frac{0.06}{12}\right)^{12(4)}" />
                        </div>

                        <p><strong>Step 3:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{A\approx\$2541.16}" />
                        </div>

                        <h4>Continuous Compounding</h4>

                        <p>
                            When interest is compounded continuously, it is added
                            continuously rather than at separate intervals.
                        </p>

                        <p>The formula is:</p>

                        <div className="text-center my-3">
                            <InlineMath math="A=Pe^{rt}" />
                        </div>

                        <p>
                            Here, <InlineMath math="P" /> is the principal,{" "}
                            <InlineMath math="r" /> is the annual interest rate, and{" "}
                            <InlineMath math="t" /> is the number of years.
                        </p>

                        <h4>Example: Continuous Compounding</h4>

                        <p>
                            You deposit $1,500 into an account earning 4% interest,
                            compounded continuously. Find the amount after 5 years.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="A=1500e^{0.04(5)}" />
                            <br /><br />
                            <BoxedMath math="{A\approx\$1832.10}" />
                        </div>
                    </div>

                    <div id="section6-3" className="mx-5">
                        <h3>Annual Percentage Yield (APY)</h3>

                        <p>
                            The <strong>annual percentage yield (APY)</strong> is the
                            actual yearly percentage earned on an account after accounting
                            for compounding.
                        </p>

                        <p>
                            Unlike the stated annual interest rate, APY includes the effect
                            of how frequently interest is compounded.
                        </p>

                        <p>For an account compounded n times per year:</p>

                        <div className="text-center my-3">
                            <InlineMath math="APY=\left(1+\frac{r}{n}\right)^n-1" />
                        </div>

                        <h4>Example</h4>

                        <p>
                            An account offers a 6% annual interest rate compounded monthly.
                            Find its APY.
                        </p>

                        <p><strong>Step 1:</strong> Identify the values.</p>

                        <div className="text-center my-3">
                            <InlineMath math="r=0.06,\quad n=12" />
                        </div>

                        <p><strong>Step 2:</strong> Substitute into the formula.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="APY=\left(1+\frac{0.06}{12}\right)^{12}-1" display />
                        </div>

                        <p><strong>Step 3:</strong> Evaluate and convert to a percentage.</p>

                        <div className="text-center my-3">
                            <InlineMath math="APY\approx0.06168" />
                            <br /><br />
                            <BoxedMath math="APY\approx6.17\%" />
                        </div>

                        <p>
                            The account's effective annual yield is approximately 6.17%.
                        </p>
                    </div>

                    <div id="section6-4" className="mx-5">
                        <h3>Present and Future Value of an Annuity</h3>

                        <p>
                            An <strong>annuity</strong> is a series of equal payments made
                            at regular intervals. Examples include regular savings deposits,
                            retirement contributions, and loan payments.
                        </p>

                        <p>
                            The formulas below assume payments are made at the end of each
                            period, which is called an <strong>ordinary annuity</strong>.
                        </p>

                        <h4>Future Value of an Annuity</h4>

                        <p>
                            The <strong>future value</strong> is the total value of all
                            payments after interest has accumulated.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="FV=PMT\left(\frac{(1+i)^n-1}{i}\right)" display />
                        </div>

                        <ul>
                            <li><InlineMath math="PMT" /> is the regular payment.</li>
                            <li><InlineMath math="i" /> is the interest rate per payment period.</li>
                            <li><InlineMath math="n" /> is the total number of payments.</li>
                        </ul>

                        <h5>Example</h5>

                        <p>
                            You deposit $100 at the end of each month into an account
                            earning 6% annual interest, compounded monthly. Find the
                            value after 2 years.
                        </p>

                        <p><strong>Step 1:</strong> Identify the values.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="PMT=100,\quad i=\frac{0.06}{12}=0.005,\quad n=24" display/>
                        </div>

                        <p><strong>Step 2:</strong> Substitute into the formula.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="FV=100\left(\frac{(1.005)^{24}-1}{0.005}\right)" display />
                        </div>

                        <p><strong>Step 3:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{FV\approx\$2543.20}" />
                        </div>

                        <h4>Present Value of an Annuity</h4>

                        <p>
                            The <strong>present value</strong> is how much a series of
                            future payments is worth today.
                        </p>

                        <div className="text-center my-3">
                            <ScrollMath math="PV=PMT\left(\frac{1-(1+i)^{-n}}{i}\right)" display />
                        </div>

                        <h5>Example</h5>

                        <p>
                            You will receive $200 at the end of each month for 3 years.
                            If the monthly interest rate is 0.5%, find the present value
                            of these payments.
                        </p>

                        <p><strong>Step 1:</strong> Identify the values.</p>

                        <div className="text-center my-3">
                            <InlineMath math="PMT=200,\quad i=0.005,\quad n=36" />
                        </div>

                        <p><strong>Step 2:</strong> Substitute into the formula.</p>

                        <div className="text-center my-3">
                            <ScrollMath math="PV=200\left(\frac{1-(1.005)^{-36}}{0.005}\right)" display />
                        </div>

                        <p><strong>Step 3:</strong> Evaluate.</p>

                        <div className="text-center my-3">
                            <BoxedMath math="{PV\approx\$6588.10}" />
                        </div>

                        <p>
                            The future payments are worth approximately $6,588.10 today
                            at the given interest rate.
                        </p>

                        <PracticeSection
                            id="mathematics-of-finance-practice"
                            problems={[
                                {
                                    prompt: <>Find the final amount of $500 invested at 4% annual interest for 3 years, compounded annually.</>,
                                    solution: <><ScrollMath math="A=500(1.04)^3\approx\$562.43" /></>,
                                },
                                {
                                    prompt: <>Find the amount of $1,000 invested at 6% interest for 2 years, compounded quarterly.</>,
                                    solution: <><ScrollMath math="A=1000(1+0.06/4)^8\approx\$1126.49" /></>,
                                },
                                {
                                    prompt: <>Find the amount of $2,000 invested at 3% interest for 5 years, compounded continuously.</>,
                                    solution: <><ScrollMath math="A=2000e^{0.03(5)}\approx\$2323.67" /></>,
                                },
                                {
                                    prompt: <>Find the APY for a 5% annual interest rate compounded monthly.</>,
                                    solution: <><ScrollMath math="APY=(1+0.05/12)^{12}-1\approx5.12\%" /></>,
                                },
                                {
                                    prompt: <>You deposit $50 at the end of each month for 12 months. The monthly interest rate is 0.5%. Find the future value.</>,
                                    solution: <><ScrollMath math="FV=50\left(\frac{(1.005)^{12}-1}{0.005}\right)\approx\$616.77" /></>,
                                },
                                {
                                    prompt: <>Find the present value of receiving $100 at the end of each month for 12 months, with a monthly interest rate of 1%.</>,
                                    solution: <><ScrollMath math="PV=100\left(\frac{1-(1.01)^{-12}}{0.01}\right)\approx\$1125.51" /></>,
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