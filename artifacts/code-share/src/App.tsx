import { useRef, useState, useCallback } from "react";

const PLACEHOLDER_CODE = `def greet(name: str) -> str:
    """Return a friendly greeting."""
    return f"Hello, {name}!"


def fibonacci(n: int) -> list[int]:
    """Generate the first n Fibonacci numbers."""
    if n <= 0:
        return []
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq[:n]


if __name__ == "__main__":
    print(greet("world"))
    print(fibonacci(10))
`;

export default function App() {
  const preRef = useRef<HTMLPreElement>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = useCallback(async () => {
    const text = preRef.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }

    if (fadeTimer.current !== null) {
      clearTimeout(fadeTimer.current);
      fadeTimer.current = null;
    }

    setToastVisible(true);

    fadeTimer.current = setTimeout(() => {
      setToastVisible(false);
      fadeTimer.current = null;
    }, 1500);
  }, []);

  return (
    <>
      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body, #root {
          width: 100%;
          height: 100%;
        }

        body {
          background-color: #1e1e1e;
        }
      `}</style>

      <div
        onClick={handleClick}
        style={{
          minHeight: "100vh",
          width: "100%",
          backgroundColor: "#1e1e1e",
          cursor: "pointer",
        }}
      >
        <pre
          ref={preRef}
          style={{
            minHeight: "100vh",
            padding: "24px",
            color: "#d4d4d4",
            fontFamily: "'Fira Code', 'Cascadia Code', Consolas, Menlo, monospace",
            fontSize: "14px",
            lineHeight: "1.6",
            whiteSpace: "pre",
            wordWrap: "normal",
            overflowX: "auto",
            userSelect: "text",
          }}
        >
          {PLACEHOLDER_CODE}
        </pre>
      </div>

      <div
        style={{
          position: "fixed",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          backgroundColor: "#3a3a3a",
          color: "#d4d4d4",
          fontFamily: "'Fira Code', 'Cascadia Code', Consolas, Menlo, monospace",
          fontSize: "13px",
          padding: "8px 20px",
          borderRadius: "6px",
          border: "1px solid #555",
          pointerEvents: "none",
          opacity: toastVisible ? 1 : 0,
          transition: "opacity 0.15s ease",
          whiteSpace: "nowrap",
          zIndex: 9999,
        }}
      >
        Copied!
      </div>
    </>
  );
}
