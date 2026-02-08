import { useEffect, useState } from 'react';
import { Button } from '@mui/material';
import { AskModel,listAvailableModels } from './ai';
import ReactMarkdown from 'react-markdown'

export default function App() {
  const [models, setModels] = useState<string[]>([])
  const [currentModel, setCurrentModel] = useState<string>("")
  const [prumptMsg, setPrumptMsg] = useState<string>("")
  const [result, setResult] = useState<string>("")

  useEffect(() => {
    const loadModels = async () => {
    const models = await listAvailableModels();
     setModels(models);
   };
   loadModels();
  }, [models]); 

  function updatePrumpt(event:React.ChangeEvent<HTMLTextAreaElement>){
    setPrumptMsg(event.target.value)
  }

  async function runPrumpt(){
    const res = await AskModel(currentModel,prumptMsg) as string
    setResult(res)
  }
const modlesMarkup = models.map(model => (
  <label key={model}>
    <input 
      type="radio" 
      checked={currentModel === model}
      onChange={() => setCurrentModel(model)}
      value={model} 
      name="model" />
      {model}
  </label>
));  return (
    <>
      <div id='models'>
        {modlesMarkup}
      </div>
      <textarea 
      name="prumpt" 
      id="" 
      onChange={updatePrumpt}
      >
        
      </textarea>
        <br/>
        <Button variant='contained' onClick={runPrumpt} disabled={currentModel===''?true:false}>run</Button>
      
      {/* [3] Render the state directly */}
      <div id='output' style={{ whiteSpace: 'pre-wrap' }}>
        <ReactMarkdown>{result}</ReactMarkdown>
      </div>
    </>
  );
}
