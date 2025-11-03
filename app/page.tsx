"use client";

import { Activity, useState } from "react";

export default function Home() {
    const [show, setShow] = useState(false);

    return (
        <main id="main" className="w-screen min-h-screen flex items-center justify-center text-2xl">
            <Activity mode={show ? "hidden" : "visible"}>
                <button
                    className="hw-button bg-linear-to-br from-[#ff9a9e] to-[#fecfef] px-5 py-3 rounded-full font-semibold cursor-pointer shadow-sm"
                    onClick={() => setShow((s) => !s)}
                    aria-pressed={show}
                >
                    Click me
                </button>
            </Activity>

            <Activity mode={show ? "visible" : "hidden"}>
                <div
                    className={`hw-message flex items-center justify-center gap-3 font-bold text-[#2b2b2b] ${
                        show ? "pop" : "hidden"
                    }`}
                    role="status"
                >
                    <span className="flowers inline-block origin-center ">🌸🌼🌺</span>
                    <span className="inline-block origin-center text-3xl">Hello World!</span>
                </div>
            </Activity>
        </main>
    );
}
