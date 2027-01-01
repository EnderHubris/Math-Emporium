import type { Section } from "../components/Sections";

// content imports
import FuncsAndLimits from "../pages/calculus/FuncsAndLimits";
import Derivatives from "../pages/calculus/Derivatives";
import ApplyDifferential from "../pages/calculus/ApplyDifferential";
import Integrals from "../pages/calculus/Integrals";
import InverseFunctions from "../pages/calculus/InverseFunctions";

// every index has a connected page referenced from `src/pages/TOPIC/SECTION`
export const SECTIONS: Section[] = [
    /* label used as a key in the table-of-contents generation */
    { label: "funcs&limits", name: "Functions & Limits", content: FuncsAndLimits },
    { label: "derivities", name: "Derivatives", content: Derivatives },
    { label: "appli_derivities", name: "Applications of Differentiation", content: ApplyDifferential },
    { label: "integration", name: "Integrals", content: Integrals },
    {
        label: "inverseFuncs",
        name: "Inverse Functions: Exponential, Logarithmic, and Inverse Trigonometric Functions",
        content: InverseFunctions
    },
];
