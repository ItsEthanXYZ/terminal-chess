import type { Chess } from "chess.js";
import { Box, Text } from "ink";
import { getCharAt, sizeToDimension } from "@/lib/chess/board";

type ChessBoardProps = {
	chess: Chess;
	size?: number;
};

export function ChessBoard({ chess, size = 1 }: ChessBoardProps) {
	const dimensions = sizeToDimension(size);

	return (
		<Box flexDirection="column">
			{Array.from({ length: dimensions.height }, (_, row) => (
				<Text key={row}>
					{Array.from({ length: dimensions.width }, (_, col) =>
						getCharAt(chess, size, row, col),
					)}
				</Text>
			))}
		</Box>
	);
}
