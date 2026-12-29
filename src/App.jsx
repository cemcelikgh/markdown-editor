import { useState } from 'react';
import Editor from './components/Editor';
import Previewer from './components/Previewer';
import initialText from './others/previewerContent';
import './App.css';

function App() {

  const [text, setText] = useState(initialText);
  const [display, setDisplay] = useState({
    editor: true,
    previewer: true
  });

  return (
    <>
      {display.editor &&
      <Editor
        text={text}
        setText={setText}
        display={display}
        setDisplay={setDisplay}
      />
      }
      {display.previewer &&
      <Previewer
        text={text}
        display={display}
        setDisplay={setDisplay}
      />
      }
    </>
  );

};

export default App;
