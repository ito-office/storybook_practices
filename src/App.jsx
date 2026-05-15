import './App.css'
import MyButton from './components/MyButton/MyButton'
import { Button } from './stories/Button'

function App() {

  return (
    <>
      <h1>Storybook使う</h1>
      <Button
        backgroundColor="#e9e83f"
        label="Button"
        onClick={() => {}}
        primary
      />
      <MyButton />
      <MyButton
        backgroundColor="#73e1b3"
        label="ボタン"
        onclick={() => {}}
        size="medium"
      />
    </>
  )
}

export default App
