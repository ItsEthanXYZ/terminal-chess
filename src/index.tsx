import useStdoutDimensions from "@hooks/useStdoutDimensions";
import { Box, render, Text, useInput } from "ink";
import { useState } from "react";
import Fullscreen from "./fullscreen";

export default function App() {
	const [columns, rows] = useStdoutDimensions();
	const [input, setInput] = useState("");

	useInput((input, key) => {
		if (key.ctrl && input === "d") {
			process.exit();
		}

		if (!key.return) {
			setInput(input);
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
			<Text>{input}</Text>
		</Box>
	);
}

render(
	<Fullscreen>
		<App />
	</Fullscreen>,
);
