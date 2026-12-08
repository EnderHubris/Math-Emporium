import type { Section } from "../components/Sections";

// section collection imports per topic
import { SECTIONS } from "../topics/PreCalc";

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
        sections: SECTIONS
    },
    {
        name: "Calculus",
        query: "calc-1",
        description: "",
        sections: []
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