import React from 'react';
import { MATERIAS_SENAI } from '../data/materiasPortfolio.js';
import '../css/selecao.css';

export default function SelecaoSenai({ onVoltar, onSelecionarMateria }) {
  return (
    <main className="selecao-page">
      <div className="container container-materias">
        <h1>Portfólio SENAI</h1>
        <h2>Selecione a matéria que deseja acessar:</h2>

        <div className="opcoes opcoes-materias">
          {MATERIAS_SENAI.map((materia) => (
            <button
              key={materia.id}
              className="botao botao-materia"
              onClick={() => onSelecionarMateria(materia)}
            >
              {materia.nome}
              <span className="descricao">Acessar portfólio da matéria</span>
            </button>
          ))}
        </div>

        <button className="voltar-login" onClick={onVoltar}>
          ← Voltar para a Seleção Principal
        </button>
      </div>
    </main>
  );
}
