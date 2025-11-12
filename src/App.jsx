import { Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import Home from './pages/Home';
import Tasks from './pages/Tasks';
import ApiDemo from './pages/ApiDemo';
import Contact from './pages/Contact';
function App() {
  return (
    <Layout> 
  <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/tasks" element={<Tasks />} />
  <Route path="/api" element={<ApiDemo />} />
  <Route path="/contact" element={<Contact />} />
</Routes>
    </Layout>
  );
}

export default App;
