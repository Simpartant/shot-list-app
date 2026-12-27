import type { CompositionId } from "./compositions";
import type { ShotId } from "./suggestions";

export type GuideArea = { label: string; x: number; y: number; w: number; h: number };

export type Guide = { path: string; areas: GuideArea[] };

const SHARED_PATHS: Partial<Record<CompositionId, string>> = {
  thirds: "M106.7 0V180M213.3 0V180M0 60H320M0 120H320",
  center: "M160 0V180M0 90H320",
  fill: "M6 6H314V174H6Z",
};

const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${rx * 2} 0a${rx} ${ry} 0 1 0 ${-rx * 2} 0`;

export const SHOT_PATHS: Partial<Record<ShotId, string>> = {
  "street-1": "M0 10L114 88L0 140M320 20L122 88L320 150M100 180L116 88",
  "street-7": "M12 164L112 104M86 164L136 104M234 164L184 104M308 164L208 104",
  "indoor-1": "M64 0V116L0 180M256 0V116L320 180",
  "nature-2": "M84 180Q144 130 140 80M240 180Q164 126 160 80",
  "nature-6": "M60 180Q130 130 142 84M248 180Q164 130 158 84",
  "market-1": "M0 24L140 80L0 180M320 24L180 80L320 180",
  "lake-2": "M56 180Q214 117 226 46M176 180Q252 120 234 46",
  "landmark-4": "M50 180L132 16M270 180L188 16",
  "landmark-6": "M100 180L146 126M220 180L174 126",
  "general-2": "M70 180Q200 129 150 80M178 180Q262 129 166 80",
  "general-6": "M80 180L146 120M240 180L174 120",

  "cafe-4": "M0 0L320 180",
  "beach-2": "M320 46Q230 80 170 116T0 180",
  "beach-3": "M20 180L300 22",
  "street-2": "M0 180L320 46",
  "indoor-4": "M84 0L234 180",

  "cafe-6": "M92 172V12H228V172",
  "cafe-9": ellipse(160, 90, 74, 74),
  "indoor-2": "M86 180V8H234V180",
  "indoor-6": "M94 168V12H226V168",
  "indoor-9": "M36 180V8H284V180",
  "nature-4": ellipse(160, 90, 105, 68),
  "market-9": ellipse(160, 94, 74, 70),
  "temple-6": "M96 160V44H224V160",
  "restaurant-3": "M92 172V16H228V172",
  "restaurant-6": "M40 10L190 118",
  "hotel-2": "M0 180L96 112M320 180L224 112M0 0L96 36M320 0L224 36",
  "hotel-4": "M104 168V16H216V168",
  "hotel-5": "M30 56L290 140",
  "hotel-9": "M56 144V24H264V144Z",
  "church-4": "M96 160V88Q96 36 160 20Q224 36 224 88V160",
  "church-5": "M0 8L262 98M0 176L262 116",
  "landmark-8": "M101 39H219V137H101Z",
  "general-9": ellipse(160, 94, 100, 72),

  "indoor-3": "M96 62L222 76L160 136Z",
};

const empty = (x: number, y: number, w: number, h: number): GuideArea[] => [{ label: "Để trống", x, y, w, h }];

type Box = [x: number, y: number, w: number, h: number];

const depth = (...boxes: [near: Box, middle: Box, far: Box]): GuideArea[] =>
  boxes.map(([x, y, w, h], i) => ({ label: ["Gần", "Giữa", "Xa"][i], x, y, w, h }));

export const SHOT_AREAS: Partial<Record<ShotId, GuideArea[]>> = {
  "beach-5": empty(140, 16, 170, 134),
  "beach-6": empty(130, 14, 180, 104),
  "beach-7": empty(130, 14, 180, 106),
  "street-6": empty(160, 18, 150, 146),
  "temple-3": empty(140, 14, 170, 152),
  "restaurant-7": empty(60, 6, 200, 86),
  "hotel-6": empty(152, 16, 160, 120),
  "church-9": empty(130, 12, 178, 112),
  "lake-7": empty(140, 40, 170, 126),
  "landmark-7": empty(96, 12, 150, 110),

  "cafe-2": depth([4, 88, 158, 88], [166, 98, 96, 56], [194, 28, 108, 72]),
  "beach-4": depth([4, 138, 312, 38], [4, 96, 312, 38], [4, 8, 312, 84]),
  "street-5": depth([4, 68, 128, 108], [140, 68, 94, 106], [112, 8, 110, 54]),
  "street-8": depth([160, 16, 156, 160], [84, 80, 64, 82], [4, 52, 76, 68]),
  "indoor-5": depth([2, 80, 108, 96], [114, 44, 160, 104], [278, 4, 38, 88]),
  "nature-1": depth([4, 138, 132, 38], [4, 86, 312, 48], [4, 24, 312, 58]),
  "nature-8": depth([4, 64, 196, 112], [206, 20, 110, 156], [104, 20, 100, 42]),
  "market-5": depth([20, 108, 280, 68], [114, 34, 92, 72], [16, 2, 288, 30]),
  "market-6": depth([2, 134, 162, 42], [136, 70, 58, 62], [212, 14, 104, 116]),
  "market-8": depth([2, 50, 128, 126], [134, 74, 182, 70], [150, 8, 166, 62]),
  "temple-8": depth([256, 40, 58, 136], [90, 52, 140, 124], [50, 8, 200, 40]),
  "restaurant-2": depth([4, 122, 190, 54], [70, 82, 180, 36], [170, 14, 140, 62]),
  "church-8": depth([2, 96, 92, 80], [118, 52, 84, 84], [96, 6, 214, 40]),
  "lake-4": depth([16, 4, 252, 134], [4, 142, 312, 34], [234, 94, 80, 34]),
  "lake-5": depth([26, 66, 128, 110], [160, 92, 156, 84], [4, 58, 312, 30]),
  "general-5": depth([46, 88, 128, 88], [220, 92, 94, 56], [118, 30, 84, 66]),
};

export function guideFor(id: ShotId, layout: CompositionId): Guide {
  return { path: SHARED_PATHS[layout] ?? SHOT_PATHS[id] ?? "", areas: SHOT_AREAS[id] ?? [] };
}
