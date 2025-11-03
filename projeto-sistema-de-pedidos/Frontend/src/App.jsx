import { Routes, Route } from 'react-router-dom'
import PedidoList from './pages/PedidoList.jsx';
import PedidoCreate from './pages/PedidoCreate.jsx';

function App() {

  return (

    <div>
      <Routes>
        <Route path="/" element={<PedidoList />} />
        <Route path="/create" element={<PedidoCreate />} />
      </Routes>
    </div>

  );
}

export default App
