import { Chess } from "chess.js";
import { Box, render, Text, useInput, useStdout } from "ink";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ChessBoard } from "./components/chessBoard";
import { sizeToDimension } from "./lib/chess/board";

function useScreenSize() {
	const { stdout } = useStdout();
	const [size, setSize] = useState({
		width: stdout.columns,
		height: stdout.rows,
	});

	useEffect(() => {
		const onResize = () => {
			setSize({
				width: stdout.columns,
				height: stdout.rows,
			});
		};

		stdout.on("resize", onResize);
		return () => {
			stdout.off("resize", onResize);
		};
	}, [stdout]);

	return size;
}

export default function App() {
	const { height, width } = useScreenSize();
	const [entry, setEntry] = useState("");
	const [fen, setFen] = useState(new Chess().fen());

	const chess = useMemo(() => {
		const c = new Chess();
		c.load(fen);
		return c;
	}, [fen]);

	const size = useMemo(() => {
		for (let i = 2; i < 8; i++) {
			const dim = sizeToDimension(i);
			if (width >= dim.width && height >= dim.height) {
				continue;
			}
			return i - 1;
		}
	}, [height, width]);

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
		if (key.ctrl && input === "c") {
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

// Set stdin to raw mode and resume
if (process.stdin.setRawMode) {
	process.stdin.setRawMode(true);
}
process.stdin.resume();

// Render to a hidden buffer first
const instance = render(<App />, {
	exitOnCtrlC: false,
	patchConsole: false,
});

// Wait a tick for the first render to complete
await new Promise((resolve) => setImmediate(resolve));

// Now enter alternate buffer mode and show the output
process.stdout.write("\x1b[?1049h");
process.stdout.write("\x1b[2J\x1b[H");

// Force a rerender to display in the alternate buffer
instance.rerender(<App />);

// Cleanup on exit
instance.waitUntilExit().then(() => {
	// Exit alternate buffer mode
	process.stdout.write("\x1b[?1049l");
});
