import { Chess } from "chess.js";
import { Box, Text } from "ink";
import { getCharAt, sizeToDimension } from "@/lib/chess/board";

export function ChessBoard({ size = 1 }: { size?: number }) {
	const chess = new Chess();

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
