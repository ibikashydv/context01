import { useTheme } from "./hooks/useTheme";

function App() {
const { mode, toggle } = useTheme();


  return <button onClick={toggle}>Mode: {mode}</button>
}

export default App