import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import { TOPICS } from "../types/Topics";
import SectionsColumn from "./Sections";

export default function RenderTopic() {
    const [searchParams, setSearchParams] = useSearchParams();

    const topic = TOPICS.find(t => t.query === searchParams.get("topic"));

    // Clamp so ?p=99 or ?p=abc can't break the page
    const rawPage = Number(searchParams.get("p") ?? 0);
    const lastPage = topic ? Math.max(topic.sections.length - 1, 0) : 0;
    const page = topic && Number.isInteger(rawPage)
        ? Math.min(Math.max(rawPage, 0), lastPage)
        : 0;

    function goToPage(idx: number) {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);
            next.set("p", String(idx));
            next.delete("section");
            return next;
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Scroll to ?section=... when the topic/page loads (not on every ToC click)
    useEffect(() => {
        if (!topic) return;

        // Read the live URL so `section` doesn't need to be a dependency
        const id = new URLSearchParams(window.location.search).get("section");
        if (!id) return;

        let cancelled = false;
        let tries = 0;

        const tryScroll = () => {
            if (cancelled) return;
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: "auto", block: "start" });
            } else if (tries++ < 30) {
                requestAnimationFrame(tryScroll); // content not mounted yet
            }
        };

        // Wait for KaTeX fonts so layout doesn't shift after scrolling
        document.fonts.ready.then(() => requestAnimationFrame(tryScroll));

        return () => { cancelled = true; };
    }, [topic, page]);

    /** default render: topic picker */
    if (!topic) {
        return (
            <div className="container py-5">
                <div className="row g-4">
                    {TOPICS.map(item => (
                        <div className="col-12 col-md-6 col-lg-4" key={item.name}>
                            <a
                                href={`?topic=${encodeURIComponent(item.query)}`}
                                className="card h-100 text-decoration-none shadow-sm topic-card"
                            >
                                <div className="card-body">
                                    <h5 className="card-title text-center">{item.name}</h5>

                                    {item.description && (
                                        <details>
                                            <summary>Description</summary>
                                            <p className="card-text text-body-secondary">
                                                {item.description}
                                            </p>
                                        </details>
                                    )}
                                </div>
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    const Content = topic.sections[page]?.content;
    const prev = topic.sections[page - 1];
    const next = topic.sections[page + 1];

    return (
        <div className="container-fluid py-4">
            <div className="row">
                {/* Sidebar */}
                <SectionsColumn
                    title={topic.name}
                    sections={topic.sections}
                    page={page}
                    onSelect={goToPage}
                />

                {/* Main content */}
                <main className="col-12 col-md-9 col-lg-10">
                    <div className="card shadow-sm">
                        <div className="card-body p-4">
                            {Content && <Content />}

                            <div className="d-flex justify-content-between mt-4">
                                <button
                                    className="btn btn-outline-primary"
                                    disabled={!prev}
                                    title={prev?.name}
                                    onClick={() => goToPage(page - 1)}
                                >
                                    ← Prev
                                </button>
                                <button
                                    className="btn btn-primary"
                                    disabled={!next}
                                    title={next?.name}
                                    onClick={() => goToPage(page + 1)}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}