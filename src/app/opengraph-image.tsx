import { ImageResponse } from "next/og";

export const alt =
  "Hariharan Kurathallvar Sriram — Platform Engineer & Kubestronaut";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A0B0D",
          color: "#F2F4F7",
          padding: "64px",
          border: "1px solid #22262C",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #22262C",
            paddingBottom: "24px",
            fontSize: "20px",
            color: "#8E95A0",
          }}
        >
          <span style={{ color: "#4C8DFF", fontWeight: 500 }}>
            UKRI STFC (ISIS Neutron and Muon Source)
          </span>
          <span>Oxfordshire / Didcot, UK</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#F2F4F7",
            }}
          >
            Hariharan Kurathallvar Sriram
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "#4C8DFF",
            }}
          >
            Platform Engineer · Cloud-Native Infrastructure &amp; Distributed Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #22262C",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#C8CDD5",
          }}
        >
          <span>Kubestronaut · CKA · CKAD · CKS · KCSA · KCNA</span>
          <span style={{ color: "#34B27B", fontWeight: 500 }}>hari.engineer</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
