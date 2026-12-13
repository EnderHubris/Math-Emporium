import { InlineMath } from "react-katex";

interface BoxedMathProps {
    math: string;
    className?: string;
    style?: React.CSSProperties;
}

export default function BoxedMath({ math, className = "", style = {} }: BoxedMathProps) {
    return (
        <span
            className={`boxed-math ${className}`}
            style={style}
        >
            <InlineMath math={math} />
        </span>
    );
}