import type { Color, PieceSymbol, Square } from "chess.js";

export type ChessBoard = ({
	square: Square;
	type: PieceSymbol;
	color: Color;
} | null)[][];
