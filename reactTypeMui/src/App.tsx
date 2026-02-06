import { useState } from 'react';
import { Button } from '@mui/material';
import { getRecipeFromMistral } from './ai';
import ReactMarkdown from 'react-markdown'

export default function App() {
  const [recipe, setRecipe] = useState<string>(''); // [1] Initialize state

  async function runPrumpt() {


    const res = await getRecipeFromMistral([
      'chicken', 'cheese', 'olives', 'white sauce'
    ]);
    setRecipe(res as string); // [2] Update state
  }

  return (
    <>
      <Button variant='contained' onClick={runPrumpt}>run</Button>
      <br/>
      <textarea name="prumpt" id=""></textarea>
      
      {/* [3] Render the state directly */}
      <div id='output' style={{ whiteSpace: 'pre-wrap' }}>
        <ReactMarkdown>{recipe}</ReactMarkdown>
      </div>
    </>
  );
}
