import useStdoutDimensions from "@hooks/useStdoutDimensions";
import { Chess } from "chess.js";
import { Box, render, Text, useInput } from "ink";
import { useCallback, useMemo, useState } from "react";
import { ChessBoard } from "./components/chessBoard";
import Fullscreen from "./fullscreen";
import { sizeToDimension } from "./lib/chess/board";

export default function App() {
	const [columns, rows] = useStdoutDimensions();
	const [entry, setEntry] = useState("");
	const [fen, setFen] = useState(new Chess().fen());

	const chess = useMemo(() => {
		const c = new Chess();
		c.load(fen);
		return c;
	}, [fen]);

	const size = useMemo(() => {
		const width = columns;
		const height = rows;
		for (let i = 2; i < 8; i++) {
			const dim = sizeToDimension(i);
			if (width >= dim.width && height >= dim.height) {
				continue;
			}
			return i - 1;
		}
	}, [columns, rows]);

	const move = useCallback(
		(san: string) => {
			const c = new Chess();
			c.load(fen);

			setEntry(san);
			try {
				c.move(san);
				setFen(c.fen());
			} catch (error) {
				// Invalid move: ${san}
			}
		},
		[fen],
	);

	useInput((input, key) => {
		if (key.ctrl && input === "d") {
			process.exit();
		}

		if (key.return) {
			move(entry);
			setEntry("");
		} else if (key.backspace || key.delete) {
			setEntry((prevInput) => prevInput.slice(0, -1));
		} else {
			setEntry((prevInput) => prevInput + input);
		}
	});

	return (
		<Box
			width={columns}
			height={rows}
			borderStyle="single"
			alignItems="center"
			justifyContent="center"
			flexDirection="column"
		>
			<Box flexDirection="row" flexGrow={1} width="100%">
				<Box alignItems="center" justifyContent="center" paddingX={1}>
					<ChessBoard chess={chess} size={size} />
				</Box>
				<Box borderStyle="single" flexGrow={1}></Box>
			</Box>
			<Box
				borderStyle="single"
				alignItems="center"
				justifyContent="center"
				width="50%"
				height={3}
			>
				<Text>{entry}</Text>
			</Box>
		</Box>
	);
}

render(
	<Fullscreen>
		<App />
	</Fullscreen>,
);
