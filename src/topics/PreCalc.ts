import type { Section } from "../components/Sections";

// content imports
import Prerequisite from "../pages/precalculus/Prereq";
import FuncsAndGraphs from "../pages/precalculus/FuncsAndGraphs";
import PolyPowRatFuncs from "../pages/precalculus/PolyPowRatFuncs";
import ExpoLogisticLogFuncs from "../pages/precalculus/ExpoLogisticLogFuncs";
import TrigFuncs from "../pages/precalculus/TrigFuncs";
import AnalyticTrigFuncs from "../pages/precalculus/AnalyticTrigFuncs";
import SystemsAndMatrices from "../pages/precalculus/SystemsAndMatrices";
import AnalyticGeo from "../pages/precalculus/AnalyticGeo";

// every index has a connected page referenced from `src/pages/TOPIC/SECTION`
export const SECTIONS: Section[] = [
    { label: "prereq", name: "Prerequisite", content: Prerequisite }, /* label used as a key in the table-of-contents generation */
    { label: "funcs_and_graphs", name: "Functions & Graphs", content: FuncsAndGraphs },
    { label: "polyPowRats", name: "Polynomial, Power, and Rational Functions", content: PolyPowRatFuncs },
    { label: "expoLogiLogs", name: "Exponential, Logistic, and Logarithmic Functions", content: ExpoLogisticLogFuncs },
    { label: "trigFuncs", name: "Trigonometric Functions", content: TrigFuncs },
    { label: "analyticTrigFuncs", name: "Analytic Trigonometry", content: AnalyticTrigFuncs },
    { label: "systemsAndMatrices", name: "Systems and Matrices", content: SystemsAndMatrices },
    { label: "analyticGeometry", name: "Analytic Geometry in Two and Three Dimensions", content: AnalyticGeo },
];
