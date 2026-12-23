import styled from "styled-components";

const SealContainer = styled.div<{ $size: "small" | "large" }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 10px 5px 5px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
  color: #f4f4f5;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space: nowrap;

  ${(p) =>
    p.$size === "large" &&
    `
      width: min(100%, 300px);
      flex-direction: column;
      gap: 16px;
      padding: 22px;
      border-radius: 24px;
      background: linear-gradient(155deg, #29292e, #111113);
      box-shadow: 0 24px 48px -24px rgba(17, 18, 21, 0.45);
      font-size: 12px;
      letter-spacing: 0.12em;
      white-space: normal;
    `}
`;

const AvatarCircle = styled.span<{ $size: "small" | "large" }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${(p) => (p.$size === "large" ? "min(100%, 176px)" : "28px")};
  height: ${(p) => (p.$size === "large" ? "176px" : "28px")};
  border-radius: 50%;
  background: #18181b;
  border: 1px solid rgba(250, 204, 21, 0.45);
  overflow: hidden;
  flex-shrink: 0;

  ${(p) =>
    p.$size === "large" &&
    `
      border-width: 2px;
      box-shadow: 0 0 0 8px rgba(250, 204, 21, 0.08);
    `}
`;

type LegoAuthorSealProps = {
  label: string;
  size?: "small" | "large";
};

export function LegoAuthorSeal({ label, size = "small" }: LegoAuthorSealProps) {
  return (
    <SealContainer $size={size} title={label} aria-label={label}>
      <AvatarCircle $size={size} aria-hidden="true">
        <svg
          width={size === "large" ? "148" : "24"}
          height={size === "large" ? "148" : "24"}
          viewBox="0 0 32 32"
          fill="none"
        >
          {/* LEGO Top Stud */}
          <rect x="11.5" y="2.5" width="9" height="3.5" rx="1.2" fill="#facc15" stroke="#111215" strokeWidth="1.2" />
          {/* LEGO Head */}
          <rect x="7" y="5.5" width="18" height="19" rx="5.5" fill="#facc15" stroke="#111215" strokeWidth="1.3" />
          {/* Hair */}
          <path
            d="M7 11.5C7 7.8 9.8 5.5 16 5.5C22.2 5.5 25 7.8 25 11.5V12.5C22.5 10.6 19.6 9.8 16 9.8C12.4 9.8 9.5 10.6 7 12.5V11.5Z"
            fill="#18181b"
          />
          {/* Eyes */}
          <circle cx="12.6" cy="14.5" r="1.45" fill="#111215" />
          <circle cx="19.4" cy="14.5" r="1.45" fill="#111215" />
          <circle cx="13.1" cy="14" r="0.45" fill="#ffffff" />
          <circle cx="19.9" cy="14" r="0.45" fill="#ffffff" />
          {/* Mustache */}
          <path
            d="M16 17.3C14.2 17.3 13 18.6 11.1 18.8C10.1 18.9 9.5 18.3 9.5 18.3C9.9 20.1 11.9 20.7 13.8 20.1C14.9 19.7 15.5 19.1 16 18.8C16.5 19.1 17.1 19.7 18.2 20.1C20.1 20.7 22.1 20.1 22.5 18.3C22.5 18.3 21.9 18.9 20.9 18.8C19 18.6 17.8 17.3 16 17.3Z"
            fill="#18181b"
          />
          {/* Neck */}
          <rect x="11.5" y="24.5" width="9" height="4" rx="1" fill="#eab308" stroke="#111215" strokeWidth="1.2" />
        </svg>
      </AvatarCircle>
      <span>{size === "large" ? label : "Marco"}</span>
    </SealContainer>
  );
}
