import { Box } from "ink";

export function ChessBoard() {
	return Array.from({ length: 8 }, (_, i) => (
		<Box key={i} flexDirection="column">
			{Array.from({ length: 8 }, (_, j) => (
				<ChessSquare
					key={`${i}-${j}`}
					color={i % 2 === j % 2 ? "#e8ebcb" : "#6f8d4c"}
				/>
			))}
		</Box>
	));
}

export function ChessSquare({ color }: { color: string }) {
	return <Box width={12} height={6} backgroundColor={color}></Box>;
}
