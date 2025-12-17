import "./App.css";
import {
  Button,
  Tooltip,
  FluentProvider,
  webDarkTheme,
  Dialog,
  DialogSurface,
  DialogTrigger,
  DialogBody,
  DialogContent,
  DialogActions,
} from "@fluentui/react-components";
import { useRef } from "react";

import { ChildWindow } from "./childWindow";

function App() {
  // return <TestComponent />;
  const childWindow = useRef<ChildWindow>(null);

  return (
    <FluentProvider theme={webDarkTheme}>
      <Tooltip relationship="label" content="This is a button">
        <Button
          onClick={() => childWindow.current?.open({ title: "A child window" })}
        >
          Open Child Window
        </Button>
      </Tooltip>
      <ChildWindow imperativeRef={childWindow}>
        <Tooltip
          relationship="label"
          content="This is a button in a child window"
        >
          <Button>A Button</Button>
        </Tooltip>
        <Dialog>
          <DialogTrigger>
            <Button>Open Dialog</Button>
          </DialogTrigger>
          <DialogSurface>
            <DialogBody>
              <DialogContent>This is a dialog in a child window.</DialogContent>
              <DialogActions>
                <Button appearance="secondary">Cancel</Button>
              </DialogActions>
            </DialogBody>
          </DialogSurface>
        </Dialog>
      </ChildWindow>
    </FluentProvider>
  );
}

export default App;
