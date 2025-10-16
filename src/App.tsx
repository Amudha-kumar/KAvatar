import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './pages/Signup';
import Signin from './pages/Signin';
import AvatarLibrary from './pages/AvatarLibrary';
import KnowledgeBase from './pages/KnowledgeBase';

function App() {
  return (
    <div className="h-screen w-screen overflow-hidden">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/library" element={<AvatarLibrary/>}/>
          <Route path="/knowledgebase"element={<KnowledgeBase/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
