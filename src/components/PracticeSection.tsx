import type { ReactNode } from "react";

export interface PracticeProblem {
    prompt: ReactNode;
    solution: ReactNode;
}

interface PracticeProps {
    id: string;
    problems: PracticeProblem[];
    title?: string;
    defaultOpen?: boolean;
}

export default function PracticeSection({
    id,
    problems,
    title = "Practice",
    defaultOpen = false,
}: PracticeProps) {
    const panelId = `${id}-panel`;

    return (
        <div className="mt-4">
            <div className="card">
                <button
                    type="button"
                    className={`btn text-start fw-semibold d-flex justify-content-between align-items-center ${defaultOpen ? "" : "collapsed"}`}
                    data-bs-toggle="collapse"
                    data-bs-target={`#${panelId}`}
                    aria-expanded={defaultOpen}
                    aria-controls={panelId}
                >
                    {title} ({problems.length})
                    <span className="chevron" aria-hidden="true">▾</span>
                </button>

                <div id={panelId} className={`collapse ${defaultOpen ? "show" : ""}`}>
                    <ol className="list-group list-group-flush list-group-numbered">
                        {problems.map((p, i) => {
                            const solId = `${id}-sol-${i}`;
                            return (
                                <li key={solId} className="list-group-item">
                                    {p.prompt}
                                    <div>
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-secondary mt-2 collapsed"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#${solId}`}
                                            aria-expanded="false"
                                            aria-controls={solId}
                                        >
                                            <span className="when-closed">Show solution</span>
                                            <span className="when-open">Hide solution</span>
                                        </button>

                                        <div id={solId} className="collapse">
                                            <div className="alert alert-success mt-2 mb-0">
                                                {p.solution}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </div>
        </div>
    );
}