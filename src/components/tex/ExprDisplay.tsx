import { BlockMath } from "react-katex";

type DisplayProps = {
    title: string;
    expr: string;
    description: string;
};

export default function ExpressionDisplay({ title, expr, description }: DisplayProps) {
    return (
        <div className="row g-3 align-items-center mx-auto" style={{ maxWidth: 800 }}>
            <div className="col-12 col-md-7">
                <div className="card text-center h-100">
                    <div className="card-body">
                        <h6 className="card-title mb-2">{title}</h6>
                        <div className="expr-scroll">
                            <BlockMath math={expr} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="col-12 col-md-5">
                {description.split('\\n').map(line => (
                    <p className="mb-2">{line}</p>
                ))}
            </div>
        </div>
    );
}