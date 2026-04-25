import { PlayProvider } from "@playhtml/react";
import Navbar from './components/Navbar';
import Gallery from './components/Gallery';
import './App.css';

function App() {
  return (
    <PlayProvider>
      <div className="App">
        <Navbar />
        <main className="workspace">
          <Gallery />
        </main>
      </div>
    </PlayProvider>
  );
}

export default App;
