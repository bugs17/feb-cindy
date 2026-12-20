import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#6f1d27",
          borderRadius: 90,
          border: "8px solid #c4a574",
          color: "#e6d3b3",
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: -2,
          fontFamily: "Georgia, 'Times New Roman', serif",
        }}
      >
        CF
      </div>
    ),
    { ...size },
  );
}
