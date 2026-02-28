import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Toggle({ size = 44, iconA, iconB, value, setter }) {
    const [on, setOn] = useState(value);
    const hasIcons = !!(iconA || iconB);
    const thumb = size * 0.75;
    const gap = (size - thumb) / 2;
    const trackW = size * 2;
    const iconSz = thumb * 0.55;

    const thumbIcon = on ? iconB : iconA;
    const trackIcon = on ? iconA : iconB;

    useEffect(() => {
        setOn(value);
    }, [value]);

    const handle = () => {
        setOn(!on);
        setter();
    };

    return (
        <motion.button
            onClick={handle}
            aria-pressed={on}
            animate={{
                backgroundColor: hasIcons
                    ? on
                        ? "rgba(255,255,255,0.2)"
                        : "rgba(255,255,255,0.12)"
                    : on
                      ? "#155dfc"
                      : "#d1d5dc",
            }}
            transition={{ duration: 0.35 }}
            className="relative inline-flex shrink-0 items-center border-none cursor-pointer p-0 outline-none overflow-hidden pointer-events-auto"
            style={{
                width: trackW,
                height: size,
                borderRadius: size / 2,
                ...(hasIcons && {
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.25)",
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.3), 0 2px 8px rgba(0,0,0,0.15)",
                }),
            }}
        >
            {trackIcon && (
                <span
                    className="absolute flex items-center justify-center pointer-events-none"
                    style={{
                        left: on ? gap + (thumb - iconSz) / 2 : trackW - thumb + gap + (thumb - iconSz) / 2 - gap,
                        right: on ? "auto" : gap + (thumb - iconSz) / 2,
                        width: iconSz,
                        height: iconSz,
                        color: "#000",
                    }}
                >
                    <motion.span
                        className="flex w-full h-full items-center justify-center"
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        {trackIcon}
                    </motion.span>
                </span>
            )}

            <motion.span
                className="absolute flex items-center justify-center rounded-full"
                animate={{
                    x: on ? trackW - thumb - gap : gap,
                    backgroundColor: hasIcons ? (on ? "#155dfc" : "#155dfc") : "#ffffff",
                    boxShadow: on
                        ? "0 3px 12px rgba(80,100,255,0.35), 0 1px 4px rgba(0,0,0,0.2)"
                        : "0 3px 10px rgba(0,0,0,0.18), 0 1px 3px rgba(0,0,0,0.1)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                style={{ top: gap, width: thumb, height: thumb }}
            >
                {thumbIcon && (
                    <motion.span
                        className="flex items-center justify-center"
                        style={{ width: iconSz, height: iconSz }}
                        animate={{ color: "#ffffff" }}
                        transition={{ duration: 0.3 }}
                    >
                        {thumbIcon}
                    </motion.span>
                )}
            </motion.span>
        </motion.button>
    );
}
