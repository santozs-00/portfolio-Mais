import React from 'react';
import Portfolio from '../Portfolio.jsx';
import { MATERIAS_SENAI } from '../../data/materiasPortfolio.js';

export default function InteracaoApis({ onVoltar }) {
  const materia = MATERIAS_SENAI.find((m) => m.id === 'interacao-apis');
  return <Portfolio tipo="SENAI" materia={materia} onVoltar={onVoltar} />;
}
