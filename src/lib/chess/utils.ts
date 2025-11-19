export function padCenter(str: string, width: number, padChar = " "): string {
	if (str.length >= width) return str;
	const leftPadding = Math.floor((width - str.length) / 2);
	const rightPadding = width - str.length - leftPadding;
	return padChar.repeat(leftPadding) + str + padChar.repeat(rightPadding);
}
