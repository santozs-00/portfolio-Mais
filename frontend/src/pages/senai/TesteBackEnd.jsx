import React from 'react';
import Portfolio from '../Portfolio.jsx';
import { MATERIAS_SENAI } from '../../data/materiasPortfolio.js';

export default function TesteBackEnd({ onVoltar }) {
  const materia = MATERIAS_SENAI.find((m) => m.id === 'teste-back-end');
  return <Portfolio tipo="SENAI" materia={materia} onVoltar={onVoltar} />;
}
