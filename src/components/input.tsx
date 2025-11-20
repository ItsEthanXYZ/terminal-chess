import { Box, Text, useInput } from "ink";
import { useState } from "react";

type InputProps = {
	onSubmit: (value: string) => void;
	validCommands?: string[];
};

export default function Input({ onSubmit, validCommands }: InputProps) {
	const [value, setValue] = useState("");

	useInput((input, key) => {
		if (key.return) {
			if (!validCommands || validCommands.includes(value)) {
				onSubmit(value);
			}
			setValue("");
		} else if (key.backspace || key.delete) {
			setValue((prev) => prev.slice(0, -1));
		} else {
			setValue((prev) => prev + input);
		}
	});

	const color = validCommands
		? validCommands.includes(value)
			? "green"
			: "red"
		: "white";

	return (
		<Box
			borderStyle="single"
			alignItems="center"
			justifyContent="center"
			width="50%"
			height={3}
		>
			<Text color={color}>{value}</Text>
		</Box>
	);
}
