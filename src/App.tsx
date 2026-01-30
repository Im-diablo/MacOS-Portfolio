import {Navbar, Welcome, Dock} from "#components/index";
import gsap from "gsap";
import { Draggable } from "gsap/all";
import { Safari, Terminal } from "#windows/index";
gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <main>
        <Navbar />
        <Welcome/>
        <Dock/>

        <Terminal/>
        <Safari/>
    </main>
  )
}

export default App