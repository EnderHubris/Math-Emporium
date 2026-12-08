import type { MouseEvent } from "react";
import { useSearchParams } from "react-router-dom";

export interface TocItem {
    id: string;
    title: string;
    subsections: {id: string, title: string}[];
}

interface TocProps {
    items: TocItem[];
    title?: string;
    defaultOpen?: boolean;
    collapseId?: string;
}

export default function TableOfContents({
    items,
    title = "On this page",
    defaultOpen = true,
    collapseId = "toc-collapse",
}: TocProps) {
    const [, setSearchParams] = useSearchParams();

    function scrollTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
        e.preventDefault();

        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            next.set("section", id);
            return next;
        }, { replace: true });

        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    return (
        <nav className="card mb-4" aria-label={title}>
            <button
                type="button"
                className={`btn text-start fw-semibold d-flex justify-content-between align-items-center ${defaultOpen ? "" : "collapsed"}`}
                data-bs-toggle="collapse"
                data-bs-target={`#${collapseId}`}
                aria-expanded={defaultOpen}
                aria-controls={collapseId}
            >
                {title}
                <span className="toc-chevron" aria-hidden="true">▾</span>
            </button>

            <div id={collapseId} className={`collapse ${defaultOpen ? "show" : ""}`}>
                <ul className="list-group list-group-flush">
                    {items.map(item => (
                        <li key={item.id} className="list-group-item p-0">
                            <a
                                href={`#${item.id}`}
                                className="d-block px-3 py-2 text-decoration-none"
                                onClick={e => scrollTo(e, item.id)}
                            >
                                {item.title}
                            </a>

                            {item.subsections.length > 0 && (
                                <ul className="list-unstyled mb-0 pb-2">
                                    {item.subsections.map(sub => (
                                        <li key={sub.id}>
                                            <a
                                                href={`#${sub.id}`}
                                                className="d-block ps-5 pe-3 py-1 text-decoration-none small"
                                                onClick={e => scrollTo(e, sub.id)}
                                            >
                                                {sub.title}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}