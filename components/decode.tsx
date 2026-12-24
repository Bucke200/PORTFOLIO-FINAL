import type { CSSProperties } from "react";

// The original letters determine the size and accessible text throughout.
// Each decorative mark sits over its letter, so decoding cannot reflow the line.
export default function Decode({ children }: { children: string }) {
  const symbols = "01+/=#$%<>?*";
  return (
    <>
      {Array.from(children, (letter, index) => {
        if (!/[a-z0-9]/i.test(letter)) return letter;
        const seed = letter.charCodeAt(0) + index * 7;
        const delay = Math.round(index * Math.min(38, 420 / children.length));
        return (
          <span
            className="glyph"
            // biome-ignore lint/suspicious/noArrayIndexKey: The animation belongs to this fixed character position.
            key={`${index}-${letter}`}
            style={{ "--step": `${delay}ms` } as CSSProperties}
          >
            {letter}
            <i
              aria-hidden="true"
              data-first={"iltfrI".includes(letter) ? "/" : symbols[seed % symbols.length]}
              data-last={"iltfrI".includes(letter) ? ":" : symbols[(seed + 5) % symbols.length]}
            />
          </span>
        );
      })}
    </>
  );
}

export function DecodedHeading({ as: Tag, children }: { as: "h2" | "h3"; children: string }) {
  return (
    <Tag aria-label={children}>
      <Decode>{children}</Decode>
    </Tag>
  );
}
