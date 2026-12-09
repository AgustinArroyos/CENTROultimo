import './App.css';
import Blog from './components/Blog';
import Hero from './components/Hero';
import Mapa from './pages/Mapa';
import Gancho from './components/Gancho';
import Cursada from './components/Cursada';
import OrientacionInicio from './components/OrientacionInicio';
import MyFooter from './components/Footer';

function App() {
  return (
    <div className="flex flex-col justify-center overflow-hidden bg-white">
      <Hero />
      <Cursada />
      <OrientacionInicio />
      <Gancho />
      <Blog />
      <Mapa />
      <MyFooter />
    </div>
  );
}

export default App;
