import { Chess } from "chess.js";
import { Box, Text } from "ink";
import { useMemo } from "react";

type ChessHistoryProps = {
	pgn: string;
};

export function ChessHistory({ pgn }: ChessHistoryProps) {
	const history = useMemo(() => {
		const c = new Chess();
		c.loadPgn(pgn);
		return c.history();
	}, [pgn]);

	const historyLines = [];
	for (let i = 0; i < Math.ceil(history.length / 2); i++) {
		const whiteMove = history[i * 2];
		const blackMove = history[i * 2 + 1];
		historyLines.push(
			<HistoryLine
				key={i}
				index={i + 1}
				whiteMove={whiteMove}
				blackMove={blackMove}
			/>,
		);
	}

	return <Box flexDirection="column">{historyLines}</Box>;
}

type HistoryLineProps = {
	index: number;
	whiteMove?: string;
	blackMove?: string;
};
export function HistoryLine({ index, whiteMove, blackMove }: HistoryLineProps) {
	let str = `${index}.`;

	if (whiteMove && blackMove) {
		str += ` ${whiteMove.padEnd(8)} ${blackMove}`;
	} else if (whiteMove) {
		str += ` ${whiteMove}`;
	} else if (blackMove) {
		str += `.. ${blackMove}`;
	}

	return (
		<Box flexDirection="row">
			<Text>{str}</Text>
		</Box>
	);
}
