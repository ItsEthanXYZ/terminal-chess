import type { Color, PieceSymbol } from "chess.js";

const pieceAsciiMap: Record<PieceSymbol, string> = {
	p: ":p:",
	r: "[r]",
	n: "/n\\",
	b: "^b^",
	q: "*q*",
	k: "+k+",
};

export function getPieceAscii(type: PieceSymbol, color: Color): string {
	const ascii = pieceAsciiMap[type];
	if (color === "w") {
		return ascii.toUpperCase();
	}
	return ascii;
}
