import {Box, render, Text, useInput} from 'ink';
import Fullscreen from './fullscreen';
import useStdoutDimensions from '@hooks/useStdoutDimensions';

export default function App() {
  const [columns, rows] = useStdoutDimensions();

  useInput((_input, _key) => {});

	return (
    <Box width={columns} height={rows}>
   		<Box
         height={"100%"}
         width={"100%"}
         borderStyle={"single"}
       >
       	<Text>{columns}×{rows}</Text>
      </Box>
	 	</Box>
	);
}

render(<Fullscreen><App /></Fullscreen>);
