import type React from "react"
import { cn } from "@/lib/utils"

/** Mulubrhan's own handwriting, traced stroke by stroke from pen on paper: [path, pen width], in writing order. */
const strokes: Record<"latin" | "geez", [string, number][]> = {
  geez: [
    ["M213 62C180 95 105 165 80 212C105 210 140 200 163 193C180 160 200 105 215 64", 9],
    ["M215 62C235 42 268 40 275 62C272 100 262 150 261 190", 9],
    ["M276 78C300 92 314 115 312 140C310 165 295 188 264 192", 7],
    ["M313 127L394 119", 9],
    ["M472 62C470 82 466 100 460 122C452 150 444 178 439 200", 10],
    ["M459 118C430 140 395 180 375 206", 8],
    ["M452 162C470 145 495 135 528 131", 8],
    ["M540 137L604 127", 9],
    ["M565 222C575 185 615 120 642 88L657 86C660 125 653 175 651 214", 9],
    ["M803 122C795 100 768 108 750 125C728 148 727 185 747 199C775 206 815 194 848 188", 9],
    ["M915 102C905 130 888 160 889 182C915 190 950 180 975 172", 11],
    ["M992 102C985 140 968 170 962 205C957 235 953 260 952 282", 19],
    ["M1048 140C1036 118 1062 92 1090 96C1098 112 1072 135 1064 152C1080 142 1094 152 1089 172C1080 212 1064 252 1057 288", 9],
  ],
  latin: [
    ["M32 588C48 530 68 450 102 396", 20],
    ["M104 396C118 430 122 470 135 498", 13],
    ["M135 494C170 470 210 440 262 432", 11],
    ["M256 434C240 490 215 545 203 598", 12],
    ["M308 455C292 500 275 555 288 583C320 585 365 520 385 447C380 495 365 545 364 582", 9],
    ["M478 450C472 500 445 580 442 612C444 634 460 628 473 614", 10],
    ["M563 460C545 495 523 555 535 590C575 590 622 520 632 447C628 500 612 555 607 604", 9],
    ["M705 424C700 480 690 535 686 588", 12],
    ["M690 578C700 530 730 490 757 492C790 505 785 580 745 608C725 614 705 600 700 575", 9],
    ["M820 527C812 500 830 482 848 490C864 510 852 570 851 612", 9],
    ["M856 532C880 505 915 494 957 490", 8],
    ["M1006 422C1004 480 985 550 975 602C1000 560 1025 520 1050 508C1056 535 1028 590 1050 612C1080 618 1110 604 1140 588", 9],
    ["M1218 482C1180 474 1145 520 1141 565C1142 600 1170 600 1192 582C1220 556 1236 505 1218 482", 10],
    ["M1190 584C1200 612 1250 610 1306 588", 9],
    ["M1318 502C1314 530 1308 562 1305 590C1330 555 1355 515 1386 506C1390 530 1370 570 1383 592C1402 592 1420 572 1434 558", 9],
  ],
}
const box = { geez: "64 14 1052 264", latin: "14 366 1440 246" }

/** `draw` writes the name out, stroke by stroke. `pen` thickens the line for small sizes. */
export default function Ink({
  name,
  draw = false,
  delay = 0,
  pen = 1,
  className,
}: {
  name: "latin" | "geez"
  draw?: boolean
  delay?: number
  pen?: number
  className?: string
}) {
  return (
    <svg aria-hidden viewBox={box[name]} className={cn("ink overflow-visible", draw && "ink-draw", className)}>
      <g transform={`rotate(-2 ${name === "geez" ? "590 150" : "735 500"})`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {strokes[name].map(([d, w], i) => (
          <path key={d} d={d} pathLength={1} strokeWidth={w * pen} style={{ "--ink-d": `${delay + i * 110}ms` } as React.CSSProperties} />
        ))}
      </g>
    </svg>
  )
}
