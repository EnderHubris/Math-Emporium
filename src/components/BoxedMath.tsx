import { InlineMath } from "react-katex";

interface BoxedMathProps {
    math: string;
    className?: string;
}

export default function BoxedMath({ math, className = "" }: BoxedMathProps) {
    return (
        <span
            className={`boxed-math ${className}`}
        >
            <InlineMath math={math} />
        </span>
    );
}