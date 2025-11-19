import useStdoutDimensions from "@hooks/useStdoutDimensions";
import { Box, render, Text, useInput } from "ink";
import Fullscreen from "./fullscreen";

export default function App() {
	const [columns, rows] = useStdoutDimensions();

	useInput((input, key) => {
		if (key.ctrl && input === "d") {
			process.exit();
		}
	});

	return (
		<Box
			width={columns - 2}
			height={rows - 2}
			paddingX={1}
			margin={1}
			borderStyle={"single"}
		>
			<Text>
				{columns}×{rows}
			</Text>
		</Box>
	);
}

render(
	<Fullscreen>
		<App />
	</Fullscreen>,
);
