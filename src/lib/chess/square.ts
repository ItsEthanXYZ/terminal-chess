import type { Color, Square } from "chess.js";

export function getSquareColor(square: Square): Color {
	const file = square.charCodeAt(0) - "a".charCodeAt(0) + 1; // 1–8
	const rank = parseInt(square, 10);
	return (file + rank) % 2 === 0 ? "w" : "b";
}
