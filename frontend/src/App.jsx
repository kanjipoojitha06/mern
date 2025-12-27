import { Welcome,Vit } from "./components/welcome";
import Prop from "./components/props";
import Counter from './components/counter';
import Fetch from "./components/useEffect.jsx";
function App() {
  return (
    <>
    <Welcome/>
    <Vit/>
    <Counter />
    <Prop/>
    <Fetch/>
    </>
  );
}
export default App;