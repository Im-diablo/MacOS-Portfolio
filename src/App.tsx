import {Navbar, Welcome, Dock} from "#components/index";
import gsap from "gsap";
import { Draggable } from "gsap/all";
import { Terminal } from "#windows/index";
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
        <Navbar />
        <Welcome/>
        <Dock/>

        <Terminal></Terminal>
    </main>
  )
}

export default App