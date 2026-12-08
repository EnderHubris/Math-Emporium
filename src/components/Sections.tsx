export type Section = {
    label: string;
    name: string;
    content: () => React.JSX.Element;
};

interface SectionsProps {
    title: string;
    sections: Section[];
    page: number;
    onSelect: (idx: number) => void;
}

export default function SectionsColumn({ title, sections, page, onSelect }: SectionsProps) {
    return (
        <aside className="col-12 col-md-3 col-lg-2 mb-4">
            <h5 className="mb-3">{title}</h5>

            <div className="nav nav-pills flex-column gap-1" role="tablist" aria-orientation="vertical">
                {sections.map((s, i) => (
                    <button
                        key={s.label}
                        className={`nav-link text-start ${i === page ? "active" : ""}`}
                        type="button"
                        role="tab"
                        aria-selected={i === page}
                        onClick={() => onSelect(i)}
                    >
                        {s.name}
                    </button>
                ))}
            </div>
        </aside>
    );
}