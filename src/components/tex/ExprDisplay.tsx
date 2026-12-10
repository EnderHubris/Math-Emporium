import { BlockMath } from "react-katex";

type DisplayProps = {
    title: string;
    expr: string;
    description: string;
};

// tiny FNV-1a 32-bit hash
function fnv1a(str: string) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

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
                    <p key={fnv1a(line)} className="mb-2">{line}</p>
                ))}
            </div>
        </div>
    );
}