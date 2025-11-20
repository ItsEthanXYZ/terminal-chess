import type { Chess, Square } from "chess.js";
import { padCenter } from "../utils";
import { getPieceAscii } from "./piece";
import { getSquareColor } from "./square";

const VERTICAL_BORDER = "|";
const HORIZONTAL_BORDER = "-";
const BORDER_INTERSECTION = "+";
const DARK_SQUARE = "•";
const LIGHT_SQUARE = " ";

const CHESS_BOARD_SIZE = 8;
const CHESS_BOARD_BORDER_COUNT = CHESS_BOARD_SIZE + 1;

export function sizeToDimension(size: number): {
	width: number;
	height: number;
} {
	const squareDim = getInnerSquareDimensions(size);
	return {
		width: squareDim.width * CHESS_BOARD_SIZE + CHESS_BOARD_BORDER_COUNT,
		height: squareDim.height * CHESS_BOARD_SIZE + CHESS_BOARD_BORDER_COUNT,
	};
}

export function getInnerSquareDimensions(size: number): {
	width: number;
	height: number;
} {
	const height = size * 2 + 1;
	// These dimensions keep it roughly square while having odd lengths for both width and height
	return {
		width: 2 * height + 1,
		height: height,
	};
}

/**
 * Returns the character at the specified position on the board.
 * @param chess The chess object
 * @param size The size of the board
 * @param row The row index (in stdout characters).
 * @param col The column index (in stdout characters).
 * @returns The character at the specified position.
 */
export function getCharAt(
	chess: Chess,
	size: number,
	row: number,
	col: number,
): string {
	const squareDim = getInnerSquareDimensions(size);

	const isRowBorder = row % (squareDim.height + 1) === 0;
	const isColBorder = col % (squareDim.width + 1) === 0;

	if (isRowBorder && isColBorder) {
		return BORDER_INTERSECTION;
	} else if (isRowBorder) {
		return HORIZONTAL_BORDER;
	} else if (isColBorder) {
		return VERTICAL_BORDER;
	}

	const rank = 8 - Math.floor(row / (squareDim.height + 1));
	const file = String.fromCharCode(
		"a".charCodeAt(0) + col / (squareDim.width + 1),
	);

	const piece = chess.get((file + rank) as Square);

	const relativeRow = row % (squareDim.height + 1);
	const relativeSquareCenterRow = (squareDim.height + 1) / 2;
	const isCenterRow = relativeRow === relativeSquareCenterRow;

	if (isCenterRow && piece) {
		const relativeCol = col % (squareDim.width + 1);
		const centerString = padCenter(getPieceAscii(piece), squareDim.width);

		// biome-ignore lint/style/noNonNullAssertion: <padCenter guarantees the string is at least length squareDim.width>
		return centerString[relativeCol - 1]!;
	}

	const color = getSquareColor((file + rank) as Square);
	if (color === "w") return LIGHT_SQUARE;
	else return DARK_SQUARE;
}
