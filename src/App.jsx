import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { ProofPageNew } from './pages/ProofPageNew';
import { Step01Problem } from './pages/Step01Problem';
import { Step02Market } from './pages/Step02Market';
import { Step03Architecture } from './pages/Step03Architecture';
import { Step04HLD } from './pages/Step04HLD';
import { Step05LLD } from './pages/Step05LLD';
import { Step06Build } from './pages/Step06Build';
import { Step07Test } from './pages/Step07Test';
import { Step08Ship } from './pages/Step08Ship';
import { ProofPage } from './pages/ProofPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/builder" element={<BuilderPage />} />
        <Route path="/preview" element={<PreviewPage />} />
        <Route path="/proof" element={<ProofPageNew />} />
        <Route path="/rb/01-problem" element={<Step01Problem />} />
        <Route path="/rb/02-market" element={<Step02Market />} />
        <Route path="/rb/03-architecture" element={<Step03Architecture />} />
        <Route path="/rb/04-hld" element={<Step04HLD />} />
        <Route path="/rb/05-lld" element={<Step05LLD />} />
        <Route path="/rb/06-build" element={<Step06Build />} />
        <Route path="/rb/07-test" element={<Step07Test />} />
        <Route path="/rb/08-ship" element={<Step08Ship />} />
        <Route path="/rb/proof" element={<ProofPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
