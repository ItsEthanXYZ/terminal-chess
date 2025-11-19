import { Box } from "ink";

export function ChessBoard() {
	return Array.from({ length: 8 }, (_, i) => (
		<Box key={i} flexDirection="column">
			{Array.from({ length: 8 }, (_, j) => (
				<ChessSquare key={`${i}-${j}`} />
			))}
		</Box>
	));
}

export function ChessSquare() {
	return <Box borderStyle="single" width={8} height={4}></Box>;
}
