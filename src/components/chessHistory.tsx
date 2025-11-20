import { Chess } from "chess.js";
import { Text } from "ink";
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

	return <Text>{JSON.stringify(history)}</Text>;
}
