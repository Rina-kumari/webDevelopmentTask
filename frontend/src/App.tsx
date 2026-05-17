import { BrowserRouter, Routes, Route } from 'react-router-dom';
import GoodMorning from './Pages/goodMorning';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<GoodMorning />} /> 
            </Routes>
        </BrowserRouter>
    );
}

export default App;