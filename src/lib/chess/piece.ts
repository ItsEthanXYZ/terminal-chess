type PieceType = "p" | "r" | "n" | "b" | "q" | "k";

const pieceAsciiMap: Record<PieceType, string> = {
	p: ":p:",
	r: "[r]",
	n: "/n\\",
	b: "^b^",
	q: "*q*",
	k: "+k+",
};

export function getPieceAscii(type: PieceType, color: "w" | "b"): string {
	const ascii = pieceAsciiMap[type];
	if (color === "w") {
		return ascii.toUpperCase();
	}
	return ascii;
}
