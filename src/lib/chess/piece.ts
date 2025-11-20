import type { Piece, PieceSymbol } from "chess.js";

const pieceAsciiMap: Record<PieceSymbol, string> = {
	p: ":p:",
	r: "[r]",
	n: "/n\\",
	b: "^b^",
	q: "*q*",
	k: "+k+",
};

export function getPieceAscii(piece: Piece): string {
	const ascii = pieceAsciiMap[piece.type];
	if (piece.color === "w") {
		return ascii.toUpperCase();
	}
	return ascii;
}
