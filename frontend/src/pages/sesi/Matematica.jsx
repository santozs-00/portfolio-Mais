import React from 'react';
import Portfolio from '../Portfolio.jsx';
import { MATERIAS_SESI } from '../../data/materiasPortfolio.js';

export default function Matematica({ onVoltar }) {
  const materia = MATERIAS_SESI.find((m) => m.id === 'matematica');
  return <Portfolio tipo="SESI" materia={materia} onVoltar={onVoltar} />;
}
