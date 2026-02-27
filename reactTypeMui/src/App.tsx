import '@fontsource-variable/outfit';
import { Button, CssBaseline, TextField } from '@mui/material';
import { useState } from 'react';
function App() {
  const [value,setValue]=useState("")
  const [isLoading]=useState(true)
  return (
    <>
    <CssBaseline/>
    <Button variant='contained'>Click Me</Button>
    <TextField
      value={value}
      onChange={(e)=>setValue(e.target.value)}
      error={!value}
      disabled={!isLoading}
    />
    </>
  )
}

export default App
