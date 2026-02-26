import { useState, useRef, useEffect, useCallback } from "react";

const ITEM_H = 32;
const VISIBLE = 3;

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
const minutes = ["00", "15", "30", "45"];

function InfiniteDrumPicker({ items, value, onChange }) {
    const ref = useRef(null);
    const snapTimer = useRef(null);
    const lastChangeRef = useRef(value);

    const repeats = 5;
    const infiniteItems = Array(repeats).fill(items).flat();
    const centerOffset = items.length * Math.floor(repeats / 2);

    const [centeredIdx, setCenteredIdx] = useState(items.indexOf(value) + centerOffset);

    const scrollTo = useCallback((i, smooth = true) => {
        if (!ref.current) return;
        ref.current.scrollTo({
            top: i * ITEM_H,
            behavior: smooth ? "smooth" : "auto",
        });
    }, []);

    useEffect(() => {
        const initialIdx = items.indexOf(value) + centerOffset;
        scrollTo(initialIdx, false);
    }, []);

    const handleScroll = useCallback(() => {
        const el = ref.current;
        if (!el) return;

        const scrollTop = el.scrollTop;
        const currentIdx = Math.round(scrollTop / ITEM_H);

        setCenteredIdx(currentIdx);

        const distanceFromCenter = Math.abs(currentIdx - centerOffset);
        if (distanceFromCenter > items.length) {
            const actualValue = items[currentIdx % items.length];
            const newIdx = items.indexOf(actualValue) + centerOffset;
            requestAnimationFrame(() => {
                scrollTo(newIdx, false);
                setCenteredIdx(newIdx);
            });
            return;
        }

        clearTimeout(snapTimer.current);
        snapTimer.current = setTimeout(() => {
            const finalIdx = Math.round(el.scrollTop / ITEM_H);
            const actualIdx = finalIdx % items.length;
            const newValue = items[actualIdx];

            scrollTo(finalIdx, true);

            if (newValue !== lastChangeRef.current) {
                lastChangeRef.current = newValue;
                onChange(newValue);
            }
        }, 200);
    }, [items, onChange, scrollTo, centerOffset]);

    return (
        <div className="relative flex-1" style={{ height: ITEM_H * VISIBLE }}>
            <div
                className="absolute left-0 right-0 pointer-events-none z-0 bg-gray-100 rounded-lg"
                style={{ top: ITEM_H, height: ITEM_H }}
            />

            <div
                ref={ref}
                onScroll={handleScroll}
                className="overflow-y-scroll h-full relative z-10"
                style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    WebkitOverflowScrolling: "touch",
                }}
            >
                <div style={{ height: ITEM_H }} />
                {infiniteItems.map((item, i) => {
                    const isCentered = i === centeredIdx;
                    return (
                        <div
                            key={`${item}-${i}`}
                            onClick={() => {
                                scrollTo(i);
                                setCenteredIdx(i);
                                const actualIdx = i % items.length;
                                onChange(items[actualIdx]);
                            }}
                            className={`flex items-center justify-center cursor-pointer select-none transition-all duration-150
                                ${isCentered ? "text-gray-700" : "text-gray-300 text-xs"}`}
                            style={{ height: ITEM_H }}
                        >
                            {item}
                        </div>
                    );
                })}
                <div style={{ height: ITEM_H }} />
            </div>
        </div>
    );
}

function TimePicker({ hour, minute, onHourChange, onMinuteChange }) {
    return (
        <div className="flex items-center gap-1">
            <InfiniteDrumPicker items={hours} value={hour} onChange={onHourChange} />
            <span className="text-xl text-gray-700 leading-none">:</span>
            <InfiniteDrumPicker items={minutes} value={minute} onChange={onMinuteChange} />
        </div>
    );
}

export default function Time_range_picker(props) {
    return (
        <div className="flex flex-col gap-1 w-full">
            <p className="text-xs uppercase pl-1">Öppettider</p>
            <div className="bg-gray-50 rounded-xl p-3 border border-gray-200 text-gray-700">
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <p className="text-xs uppercase tracking-wide mb-1 text-center">Från</p>
                        <TimePicker
                            hour={props.start_hour}
                            minute={props.start_min}
                            onHourChange={props.set_start_hour}
                            onMinuteChange={props.set_start_min}
                        />
                    </div>

                    <div>
                        <p className="text-xs uppercase mb-1 text-center">Till</p>
                        <TimePicker
                            hour={props.end_hour}
                            minute={props.end_min}
                            onHourChange={props.set_end_hour}
                            onMinuteChange={props.set_end_min}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
