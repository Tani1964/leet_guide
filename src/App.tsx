"use client";

import { useEffect, useState } from "react";

const DAILY_ITEMS = [
  {
    id: "warmup",
    label: "Warm-up",
    time: "10:00 – 10:10 PM",
  },
  {
    id: "problem1",
    label: "Problem 1 Attempt",
    time: "10:10 – 10:40 PM",
  },
  {
    id: "lockin1",
    label: "Problem 1 Lock-in",
    time: "10:40 – 11:00 PM",
  },
  {
    id: "problem2",
    label: "Problem 2 Attempt",
    time: "11:00 – 11:25 PM",
  },
  {
    id: "lockin2",
    label: "Problem 2 Lock-in",
    time: "11:25 – 11:45 PM",
  },
  {
    id: "notes",
    label: "Pattern Notes",
    time: "11:45 – 11:55 PM",
  },
  {
    id: "cooldown",
    label: "Cooldown & Sleep",
    time: "11:55 – 12:00 AM",
  },
];

const INTERVIEW_SCRIPTS = [
  {
    title: "Coding – Opening",
    text: `Let me restate the problem to make sure I understand it correctly.
I’ll start by thinking about a brute-force solution to understand the problem space.`,
  },
  {
    title: "Before Coding",
    text: `The brute-force approach would be ___ with time complexity ___.
I think we can optimize this by using ___ because it allows ___.`,
  },
  {
    title: "While Coding",
    text: `I’ll start coding the optimized solution.
This variable is responsible for ___.
I’ll also handle edge cases such as ___.`,
  },
  {
    title: "If You Get Stuck",
    text: `Let me walk through an example to see where this breaks.
I think I’m missing a condition around ___.
Let me adjust my approach.`,
  },
  {
    title: "After Coding",
    text: `The time complexity of this solution is ___.
The space complexity is ___.
This works because ___.`,
  },
  {
    title: "System Design – Mini Script",
    text: `I’ll start by clarifying requirements and constraints.
At a high level, the system consists of ___.
The key challenges here are scale, latency, and reliability.
I’ll walk through the data flow end to end.`,
  },
  {
    title: "Behavioral (STAR)",
    text: `Situation: ___
Task: ___
Action: ___
Result: ___`,
  },
];

type Item = {
  id: string;
  label: string;
  time: string;
  checked: boolean;
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export default function DailyPrepTracker() {
  const [items, setItems] = useState<Item[]>(
    DAILY_ITEMS.map((i) => ({ ...i, checked: false })),
  );
  const [showScripts, setShowScripts] = useState(false);

  const storageKey = `prep-${todayKey()}`;

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(items));
  }, [items, storageKey]);

  const toggle = (id: string) => {
    setItems((items) =>
      items.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)),
    );
  };

  const completed = items.filter((i) => i.checked).length;
  const percent = Math.round((completed / items.length) * 100);

  return (
    <div
      style={{ maxWidth: 520, margin: "40px auto", fontFamily: "sans-serif" }}
    >
      <h1>Daily Google Prep</h1>
      <p>{todayKey()}</p>

      {/* Progress */}
      <div style={{ margin: "16px 0" }}>
        <strong>{percent}% Complete</strong>
        <div
          style={{
            height: 8,
            background: "#eee",
            marginTop: 4,
            borderRadius: 4,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${percent}%`,
              background: percent === 100 ? "#22c55e" : "#2563eb",
              borderRadius: 4,
            }}
          />
        </div>
      </div>

      {/* Checklist */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li key={item.id} style={{ marginBottom: 10 }}>
            <label style={{ cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggle(item.id)}
                style={{ marginRight: 8 }}
              />
              <strong>{item.time}</strong> — {item.label}
            </label>
          </li>
        ))}
      </ul>

      {percent === 100 && (
        <p style={{ marginTop: 16, color: "#22c55e" }}>
          ✅ Day completed. Close laptop.
        </p>
      )}

      {/* Interview Scripts */}
      <hr style={{ margin: "32px 0" }} />

      <button
        onClick={() => setShowScripts(!showScripts)}
        style={{
          padding: "8px 12px",
          cursor: "pointer",
          background: "#111827",
          color: "white",
          borderRadius: 6,
          border: "none",
        }}
      >
        {showScripts ? "Hide Interview Scripts" : "Show Interview Scripts"}
      </button>

      {showScripts && (
        <div style={{ marginTop: 20 }}>
          {INTERVIEW_SCRIPTS.map((script) => (
            <div
              key={script.title}
              style={{
                marginBottom: 16,
                padding: 12,
                background: "#f9fafb",
                borderRadius: 6,
              }}
            >
              <strong>{script.title}</strong>
              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  marginTop: 8,
                  fontFamily: "inherit",
                }}
              >
                {script.text}
              </pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
