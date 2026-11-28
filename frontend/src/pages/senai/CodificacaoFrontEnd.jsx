import React from 'react';
import Portfolio from '../Portfolio.jsx';
import { MATERIAS_SENAI } from '../../data/materiasPortfolio.js';

export default function CodificacaoFrontEnd({ onVoltar }) {
  const materia = MATERIAS_SENAI.find((m) => m.id === 'codificacao-front-end');
  return <Portfolio tipo="SENAI" materia={materia} onVoltar={onVoltar} />;
}
