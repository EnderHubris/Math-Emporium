import { InlineMath } from "react-katex";

interface ScrollMathProps {
    math: string;
    display?: boolean;    // larger fractions and radicals
    className?: string;
}

export default function ScrollMath({ math, display = false, className = "" }: ScrollMathProps) {
    return (
        <span className={`scroll-math ${className}`}>
            <InlineMath math={display ? String.raw`\displaystyle ${math}` : math} />
        </span>
    );
}