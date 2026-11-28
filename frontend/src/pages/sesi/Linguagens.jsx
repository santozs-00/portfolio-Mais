import React from 'react';
import Portfolio from '../Portfolio.jsx';
import { MATERIAS_SESI } from '../../data/materiasPortfolio.js';

export default function Linguagens({ onVoltar }) {
  const materia = MATERIAS_SESI.find((m) => m.id === 'linguagens');
  return <Portfolio tipo="SESI" materia={materia} onVoltar={onVoltar} />;
}
