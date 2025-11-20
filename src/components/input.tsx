import { Box, Text, useInput } from "ink";
import { useState } from "react";

type InputProps = {
	onSubmit: (value: string) => void;
};

export default function Input({ onSubmit }: InputProps) {
	const [value, setValue] = useState("");

	useInput((input, key) => {
		if (key.return) {
			onSubmit(value);
			setValue("");
		} else if (key.backspace || key.delete) {
			setValue((prev) => prev.slice(0, -1));
		} else {
			setValue((prev) => prev + input);
		}
	});

	return (
		<Box
			borderStyle="single"
			alignItems="center"
			justifyContent="center"
			width="50%"
			height={3}
		>
			<Text>{value}</Text>
		</Box>
	);
}
