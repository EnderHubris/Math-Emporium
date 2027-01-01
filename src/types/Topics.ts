import type { Section } from "../components/Sections";

// section collection imports per topic
import { SECTIONS as precalc_sections } from "../topics/PreCalc";
import { SECTIONS as calc_sections } from "../topics/Calculus";

export type TopicData = {
    name: string;
    query: string;
    description: string;
    sections: Section[];
};

export const TOPICS = [
    {
        name: "Pre-Calculus",
        query: "pre-calc",
        description: `
            This section covers topics regarding: Prereq. skills, Properties of Functions, Distance Formula,
            Mid-Point Formula, Properties of Circles, Function Composition, The 12-Basic Functions, Polynomials,
            Exponential and Logarithmic Functions, Inequalities, Degrees-Minutes-Seconds,
            Trigonometry Functions and Identities, Systems of Equations, Conics & Parabolas
        `,
        sections: precalc_sections
    },
    {
        name: "Calculus",
        query: "calc-1",
        description: `
            This section covers topics regarding: Limits of Functions, the Sandwich-Theorem, Continuity & IVT,
            derivatives, derivative rules (product/quotient/power/chain/substitution), implicit derivatives, related rates,
            Linear Approximations & Differentials, Extremas of Functions, Mean-Value-Theorem, Curve Sketching,
            Optimization Problems, Newton's Method, Integrals, Area under the Curve, Evaluating Definite Integrals,
            Fundamental Theorem of Calculus, Inverse Functions, Natural & General Log/Exponential Functions, L'Hopital's Rule
        `,
        sections: calc_sections
    },
    {
        name: "Brief Calculus II",
        query: "calc-2",
        description: "",
        sections: []
    },
    {
        name: "Linear Algebra",
        query: "linear-algebra",
        description: "",
        sections: []
    },
    {
        name: "Graph Theory & Combinatorics",
        query: "graph-combinatorics",
        description: "",
        sections: []
    }
];