import React from 'react';
import Portfolio from '../Portfolio.jsx';
import { MATERIAS_SESI } from '../../data/materiasPortfolio.js';

export default function Humanas({ onVoltar }) {
  const materia = MATERIAS_SESI.find((m) => m.id === 'humanas');
  return <Portfolio tipo="SESI" materia={materia} onVoltar={onVoltar} />;
}
