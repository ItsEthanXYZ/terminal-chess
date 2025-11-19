import useStdoutDimensions from "@hooks/useStdoutDimensions";
import { Box, render, Text, useInput } from "ink";
import Fullscreen from "./fullscreen";

export default function App() {
	const [columns, rows] = useStdoutDimensions();

	useInput((_input, _key) => {});

	return (
		<Box width={columns} height={rows} borderStyle={"single"}>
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
