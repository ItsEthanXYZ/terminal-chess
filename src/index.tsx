import useStdoutDimensions from "@hooks/useStdoutDimensions";
import { Chess } from "chess.js";
import { Box, render, useInput } from "ink";
import { useCallback, useMemo, useState } from "react";
import { ChessBoard } from "./components/chessBoard";
import Fullscreen from "./fullscreen";

export default function App() {
	const [columns, rows] = useStdoutDimensions();
	const [_input, setInput] = useState("");
	const [fen, setFen] = useState(new Chess().fen());

	const chess = useMemo(() => {
		const c = new Chess();
		c.load(fen);
		return c;
	}, [fen]);

	const onMove = useCallback(
		(san: string) => {
			const c = new Chess();
			c.load(fen);

			const move = c.move(san);
			if (move) {
				setFen(c.fen());
			} else {
				// illegal move, do nothing or show error
			}
		},
		[fen],
	);

	useInput((input, key) => {
		if (key.ctrl && input === "d") {
			process.exit();
		}

		if (key.return) {
			setInput("");
		} else if (key.backspace || key.delete) {
			setInput((prevInput) => prevInput.slice(0, -1));
		} else {
			setInput((prevInput) => prevInput + input);
		}
	});

	return (
		<Box
			width={columns - 2}
			height={rows - 2}
			paddingX={1}
			margin={1}
			borderStyle={"single"}
			alignItems="center"
			justifyContent="center"
		>
			<ChessBoard chess={chess} size={1} />
		</Box>
	);
}

render(
	<Fullscreen>
		<App />
	</Fullscreen>,
);
