import type { Color, Square } from "chess.js";

export function getSquareColor(square: Square): Color {
	// biome-ignore lint/style/noNonNullAssertion: <Squares will always have a character at the first position>
	const file = square[0]!.charCodeAt(0) - "a".charCodeAt(0) + 1; // 1–8
	// biome-ignore lint/style/noNonNullAssertion: <Squares will always have a character at the first position>
	const rank = parseInt(square[1]!, 10);
	return (file + rank) % 2 === 0 ? "b" : "w";
}
