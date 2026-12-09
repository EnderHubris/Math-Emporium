import type { MouseEvent } from "react";

export default function CrossRef(data: {content: string, target: string}) {
    function scrollTo(e: MouseEvent<HTMLAnchorElement>, id: string) {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    return (
        <>
            <span
                style={{ textDecoration: "underline dotted", cursor: "help" }}
                onClick={(e: MouseEvent<HTMLAnchorElement>) => scrollTo(e, data.target)}
            >
                {data.content}
            </span>
        </>
    );
}