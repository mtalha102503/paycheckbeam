import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2563eb",
          borderRadius: 128,
        }}
      >
        <svg width="380" height="380" viewBox="0 0 28 28" fill="none">
          <path
            d="M15.5 5 8 15.5h5L12.5 23 20 12.5h-5l.5-7.5Z"
            fill="#fff"
            stroke="#fff"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    ),
    { ...size },
  );
}
