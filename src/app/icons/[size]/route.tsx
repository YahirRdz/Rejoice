import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ["180", "192", "512"].map((size) => ({ size }));
}

export async function GET(_: Request, { params }: RouteContext<"/icons/[size]">) {
  const size = Number((await params).size);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2f6b4f" }}>
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 100 100">
          <path d="M50 2 L58 42 L98 50 L58 58 L50 98 L42 58 L2 50 L42 42 Z" fill="#e6c97d" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
