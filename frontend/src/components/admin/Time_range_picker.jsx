import { useState, useRef, useEffect, useCallback } from "react";

const THEME = {
    bg: "bg-white/60",
    border: "border border-gray-300",
    selectedText: "text-indigo-600",
    dimText: "text-gray-400",
    labelText: "text-gray-600",
    separatorText: "text-gray-300",
    fadeFrom: "from-white/90",
    highlight: "bg-gray-200/40",
};

const ITEM_H = 32;
const VISIBLE = 3;
const PAD = ITEM_H;

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, "0"));

function DrumPicker({ items, value, onChange }) {
    const ref = useRef(null);
    const snapTimer = useRef(null);
    const committedIdx = items.indexOf(value);
    const [centeredIdx, setCenteredIdx] = useState(committedIdx);

    const scrollTo = useCallback((i, smooth = true) => {
        ref.current?.scrollTo({ top: i * ITEM_H, behavior: smooth ? "smooth" : "auto" });
    }, []);

    useEffect(() => {
        scrollTo(committedIdx, false);
    }, []);

    const handleScroll = useCallback(() => {
        const el = ref.current;
        if (!el) return;

        const i = Math.round(el.scrollTop / ITEM_H);
        const clamped = Math.max(0, Math.min(i, items.length - 1));
        setCenteredIdx(clamped);

        clearTimeout(snapTimer.current);
        snapTimer.current = setTimeout(() => {
            const j = Math.round(el.scrollTop / ITEM_H);
            const snapped = Math.max(0, Math.min(j, items.length - 1));
            scrollTo(snapped);
            setCenteredIdx(snapped);
            onChange(items[snapped]);
        }, 120);
    }, [items, onChange, scrollTo]);

    return (
        <div className="relative" style={{ width: 40, height: ITEM_H * VISIBLE }}>
            <div
                className={`absolute left-0 right-0 pointer-events-none z-10 rounded-md ${THEME.highlight}`}
                style={{ top: ITEM_H, height: ITEM_H }}
            />

            <div
                className={`absolute top-0 left-0 right-0 pointer-events-none z-20 bg-linear-to-b ${THEME.fadeFrom} to-transparent`}
                style={{ height: ITEM_H * 0.85 }}
            />

            <div
                className={`absolute bottom-0 left-0 right-0 pointer-events-none z-20 bg-linear-to-t ${THEME.fadeFrom} to-transparent`}
                style={{ height: ITEM_H * 0.85 }}
            />

            <div
                ref={ref}
                onScroll={handleScroll}
                className="overflow-y-scroll h-full"
                style={{ scrollSnapType: "y mandatory", scrollbarWidth: "none", WebkitOverflowScrolling: "touch" }}
            >
                <div style={{ height: PAD }} />
                {items.map((item, i) => {
                    const isCentered = i === centeredIdx;
                    return (
                        <div
                            key={item}
                            onClick={() => {
                                scrollTo(i);
                                setCenteredIdx(i);
                                onChange(item);
                            }}
                            className={`flex items-center justify-center cursor-pointer select-none
                transition-all duration-150
                ${
                    isCentered
                        ? `${THEME.selectedText} font-semibold text-[15px]`
                        : `${THEME.dimText} font-normal text-[13px]`
                }`}
                            style={{ height: ITEM_H, scrollSnapAlign: "center" }}
                        >
                            {item}
                        </div>
                    );
                })}
                <div style={{ height: PAD }} />
            </div>
        </div>
    );
}

function TimePicker({ hour, minute, onHourChange, onMinuteChange }) {
    return (
        <div className="flex items-center gap-0.5">
            <DrumPicker items={hours} value={hour} onChange={onHourChange} />
            <span className={`text-sm font-light ${THEME.separatorText} leading-none`}>:</span>
            <DrumPicker items={minutes} value={minute} onChange={onMinuteChange} />
        </div>
    );
}

export default function Time_range_picker(props) {
    return (
        <div
            className={`flex items-center gap-3 px-4 py-2 rounded-2xl ${THEME.bg} ${THEME.border}`}
            style={{ width: "fit-content" }}
        >
            <div className="flex flex-col items-center gap-1">
                <span className={`text-[9px] uppercase tracking-widest ${THEME.labelText}`}>från</span>
                <TimePicker
                    hour={props.start_hour}
                    minute={props.start_min}
                    onHourChange={props.set_start_hour}
                    onMinuteChange={props.set_start_min}
                />
            </div>

            <span className={`text-base font-thin ${THEME.separatorText} mt-3`}>–</span>

            <div className="flex flex-col items-center gap-1">
                <span className={`text-[9px] uppercase tracking-widest ${THEME.labelText}`}>till</span>
                <TimePicker
                    hour={props.end_hour}
                    minute={props.end_min}
                    onHourChange={props.set_end_hour}
                    onMinuteChange={props.set_end_min}
                />
            </div>
        </div>
    );
}
