import { Chess } from "chess.js";
import { Box, render, useInput } from "ink";
import { useCallback, useMemo, useState } from "react";
import { ChessBoard } from "./components/chessBoard";
import { ChessHistory } from "./components/chessHistory";
import Input from "./components/input";
import useScreenSize from "./hooks/useScreenSize";
import { sizeToDimension } from "./lib/chess/board";

export default function App() {
	const { height, width } = useScreenSize();
	const [pgn, setPgn] = useState("");

	const size = useMemo(() => {
		for (let i = 2; i < 8; i++) {
			const dim = sizeToDimension(i);
			if (width >= dim.width && height >= dim.height) {
				continue;
			}
			return i - 1;
		}
	}, [height, width]);

	const chess = useMemo(() => {
		const newChess = new Chess();
		newChess.loadPgn(pgn);
		return newChess;
	}, [pgn]);

	const move = useCallback(
		(san: string) => {
			try {
				chess.move(san);
				setPgn(chess.pgn());
			} catch (_error) {
				// Invalid move: ${san}
			}
		},
		[chess],
	);

	useInput((input, key) => {
		if (key.ctrl && input === "c") {
			process.exit();
		}
	});

	return (
		<Box
			width={width}
			height={height}
			borderStyle="single"
			alignItems="center"
			justifyContent="center"
			flexDirection="column"
		>
			<Box flexDirection="row" flexGrow={1} width="100%">
				<Box alignItems="center" justifyContent="center" paddingX={1}>
					<ChessBoard chess={chess} size={size} />
				</Box>
				<Box borderStyle="single" flexGrow={1}>
					<ChessHistory pgn={pgn} />
				</Box>
			</Box>
			<Input onSubmit={move} validCommands={chess.moves()} />
		</Box>
	);
}

const instance = render(<App />, { exitOnCtrlC: false });
process.stdout.write("\x1b[?1049h\x1b[2J\x1b[H");
instance.rerender(<App />);
