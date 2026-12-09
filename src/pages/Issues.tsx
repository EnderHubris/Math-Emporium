import Navbar from "../components/Navbar";

export default function Issues() {
    return (
        <>
            <Navbar />
            <div className="container my-1">
                <div className="mx-auto" style={{ maxWidth: "700px" }}>
                    <h1>Report an Issue</h1>

                    <p className="text-muted">
                        Found a problem or something that isn't working correctly?
                        Let us know so we can look into it.
                    </p>

                    <span>This site is served over GitHub Pages, please report issues <a href="https://github.com/EnderHubris/Math-Emporium/issues">HERE</a>. <i>(GitHub Account Required)</i></span><br />
                    <span>Apologies for the inconveinence! Let the kitty cheer you up!</span>
                </div>

                <div className="text-center">
                    <svg
                        viewBox="0 0 400 340"
                        width="100%"
                        style={{ maxWidth: "400px" }}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        {/* Ears and head */}
                        <path d="M82 135 L62 42 Q60 30 72 40 L132 91 Q190 60 254 91 L326 40 Q338 32 334 49 L310 143 Q338 211 289 259 Q248 302 174 286 Q91 285 65 226 Q45 181 82 135Z" />

                        {/* Inner ears */}
                        <path d="M79 64 L116 101 L91 117" />
                        <path d="M318 64 L273 101 L302 119" />

                        {/* Goofy eyes */}
                        <ellipse cx="145" cy="158" rx="34" ry="40" />
                        <ellipse cx="245" cy="170" rx="42" ry="35" />
                        <circle cx="153" cy="158" r="7" />
                        <circle cx="230" cy="176" r="7" />

                        {/* Eyebrows */}
                        <path d="M111 113 Q141 94 169 117" />
                        <path d="M215 120 Q247 101 277 128" />

                        {/* Nose and mouth */}
                        <path d="M185 202 Q198 190 211 202 Q207 216 198 216Z" />
                        <path d="M198 216 Q180 238 160 221" />
                        <path d="M198 216 Q217 239 239 218" />
                        <path d="M196 233 Q190 258 205 258 Q220 256 212 234" />

                        {/* Whiskers */}
                        <path d="M112 201 L43 184 M112 217 L35 222 M119 233 L57 261" />
                        <path d="M278 204 L350 183 M282 222 L363 219 M274 239 L341 268" />

                        {/* Body */}
                        <path d="M83 226 Q66 264 86 294 Q103 321 146 307 Q176 298 185 279" />
                        <path d="M185 279 Q218 307 262 292 Q307 279 307 235" />

                        {/* Paws */}
                        <path d="M87 289 Q66 305 85 320 Q112 332 139 312" />
                        <path d="M177 285 Q155 311 173 326 Q198 342 222 312" />
                        <path d="M267 292 Q248 316 267 328 Q294 337 310 305" />
                        <path d="M105 311 L106 295 M121 315 L125 301" />
                        <path d="M188 322 L190 305 M207 320 L213 304" />
                        <path d="M278 320 L281 303 M296 315 L301 300" />

                        {/* Curly tail */}
                        <path d="M303 282 Q365 274 366 215 Q365 168 345 129 Q324 88 355 60 Q380 37 387 70 Q397 109 359 124 Q335 135 352 170" />

                        {/* Random goofy expression marks */}
                        <path d="M42 91 L26 77 M53 73 L48 52" />
                        <path d="M327 294 Q343 302 350 289" />
                    </svg>
                </div>
            </div>
        </>
    );
};