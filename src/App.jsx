import { useState } from 'react';
import { Route, Routes } from 'react-router';

import FinalRes from './pages/FinalRes';
import AllTasks from './pages/AllTasks';
import SingleTask from './pages/SingleTask';
import NewTask from './pages/NewTask';

function App() {

  return (
    <Routes>
      <Route path="/tasks" element={<FinalRes />} >
        <Route index element={<AllTasks />} />
        <Route path="new" element={<NewTask />} />
        <Route path=":id" element={<SingleTask />} />
      </Route>
    </Routes>
  )
}

export default App
