// import React, { useEffect, useState } from 'react';
// import ForgeReconciler, { Text } from '@forge/react';
// import { invoke } from '@forge/bridge';

// const App = () => {
//   const [data, setData] = useState(null);
//   useEffect(() => {
//     invoke('getText', { example: 'my-invoke-variable' }).then(setData);
//   }, []);

//   return (
//     <>
//       <Text>hey! krishti this side</Text>
//       <Text>{data ? data : 'Loading...'}</Text>
//     </>
//   );
// };

// ForgeReconciler.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );
import ForgeReconciler, { 
  Button, 
  Heading, 
  Inline, 
  Stack, 
  Text, 
  Lozenge,
  Tag, 
  useState 
} from "@forge/react";

const App = () => {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("In Progress");

  return (
    <Stack space="large" align="center">
      {/* Title Section */}
      <Heading size="xlarge">🚀 Zira UI Kit Playground</Heading>
      <Text>Experiment with interactive Forge UI components below!</Text>

      {/* Button Interaction */}
      <Stack space="medium">
        <Heading size="medium">Buttons</Heading>
        <Inline space="medium">
          <Button appearance="primary" onClick={() => setCount(count + 1)}>
            Clicked {count} times
          </Button>
          <Button appearance="warning" onClick={() => setCount(0)}>
            Reset
          </Button>
          <Button appearance="danger" onClick={() => alert("Danger Action Triggered!")}>
            Alert
          </Button>
        </Inline>
      </Stack>

      {/* Tags Section */}
      <Stack space="medium">
        <Heading size="medium">Tags</Heading>
        <Inline space="small">
          <Tag text="UI Kit" />
          <Tag text="Forge" color="standard" />
          <Tag text="React" color="green" />
          <Tag text="Interactive" color="blue" />
        </Inline>
      </Stack>

      {/* Lozenge Section */}
      <Stack space="medium">
        <Heading size="medium">Lozenges (Status Badges)</Heading>
        <Inline space="small">
          <Lozenge appearance="new">New</Lozenge>
          <Lozenge appearance="inprogress">In Progress</Lozenge>
          <Lozenge appearance="success">Completed</Lozenge>
          <Lozenge appearance="removed">Removed</Lozenge>
        </Inline>

        <Inline space="medium">
          <Text>Current Status: </Text>
          <Lozenge appearance={status.toLowerCase().replace(" ", "")}>{status}</Lozenge>
          <Button
            appearance="primary"
            onClick={() => {
              const next =
                status === "In Progress"
                  ? "Completed"
                  : status === "Completed"
                  ? "Removed"
                  : "In Progress";
              setStatus(next);
            }}
          >
            Change Status
          </Button>
        </Inline>
      </Stack>

      {/* Text Section */}
      <Stack space="medium">
        <Heading size="medium">Text Styles</Heading>
        <Stack>
          <Text>Default Text</Text>
          <Text emphasis="strong">Strong Emphasis Text</Text>
          <Text emphasis="medium">Medium Emphasis Text</Text>
          <Text type="muted">Muted Text Example</Text>
        </Stack>
      </Stack>
    </Stack>
  );
};

ForgeReconciler.render(<App />);
export default App;
