import useStdoutDimensions from "@hooks/useStdoutDimensions";
import { Box, render, useInput } from "ink";
import { useState } from "react";
import { ChessBoard } from "./components/chessBoard";
import Fullscreen from "./fullscreen";

export default function App() {
	const [columns, rows] = useStdoutDimensions();
	const [_input, setInput] = useState("");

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
			<ChessBoard size={1} />
		</Box>
	);
}

render(
	<Fullscreen>
		<App />
	</Fullscreen>,
);
