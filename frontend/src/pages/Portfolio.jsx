import React from 'react';
import { CONTEUDOS_PORTFOLIO } from '../data/materiasPortfolio.js';
import '../css/portfolio.css';

export default function Portfolio({ tipo = 'SESI', materia, onVoltar }) {
  const dadosInstituicao = CONTEUDOS_PORTFOLIO?.[tipo] || CONTEUDOS_PORTFOLIO?.SESI || {};
  const primeiraChave = Object.keys(dadosInstituicao)[0];
  const conteudo = (materia && dadosInstituicao[materia.id]) || dadosInstituicao[primeiraChave] || {};

  const identificacao = conteudo.identificacao || {};
  const reflexaoPessoal = Array.isArray(conteudo.reflexaoPessoal) ? conteudo.reflexaoPessoal : [];
  const fundamentos = Array.isArray(conteudo.fundamentos) ? conteudo.fundamentos : [];
  const participacao = Array.isArray(conteudo.participacao) ? conteudo.participacao : [];
  const projetos = Array.isArray(conteudo.projetos) ? conteudo.projetos : [];
  const reflexaoCritica = conteudo.reflexaoCritica || {};
  const vida = conteudo.vida || {};

  return (
    <div className="portfolio-container">
      {/* Botão de Voltar para a Seleção */}
      <div className="nav-bar">
        <button
          className="btn-voltar"
          onClick={() => {
            if (onVoltar) {
              onVoltar();
            } else {
              window.location.href = '/selecao';
            }
          }}
        >
          ← Voltar para a Seleção
        </button>
      </div>

      <header>
        {conteudo.tituloPrincipal && <h1>{conteudo.tituloPrincipal}</h1>}
        {conteudo.subtituloCurso && <p>{conteudo.subtituloCurso}</p>}
        {conteudo.anoLetivo && <p>{conteudo.anoLetivo}</p>}

        {conteudo.identificacao && (
          <section id="identificacao">
            <h2>Quem Sou Eu</h2>
            <dl>
              {identificacao.nome !== undefined && (
                <>
                  <dt><strong>Nome completo</strong></dt>
                  <dd>{identificacao.nome}</dd>
                </>
              )}

              {identificacao.serie !== undefined && (
                <>
                  <dt><strong>Série</strong></dt>
                  <dd>{identificacao.serie}</dd>
                </>
              )}

              {identificacao.turma !== undefined && (
                <>
                  <dt><strong>Turma</strong></dt>
                  <dd>{identificacao.turma}</dd>
                </>
              )}

              {identificacao.itinerario !== undefined && (
                <>
                  <dt><strong>Itinerário Formativo</strong></dt>
                  <dd>{identificacao.itinerario}</dd>
                </>
              )}
            </dl>
          </section>
        )}
      </header>

      <main>
        {reflexaoPessoal.length > 0 && (
          <section id="reflexao-pessoal">
            <h2>Registro Anual</h2>
            <article>
              {reflexaoPessoal.map((paragrafo, index) => (
                <p key={index}>{paragrafo}</p>
              ))}
            </article>
          </section>
        )}

        {fundamentos.length > 0 && (
          <section id="fundamentos">
            <h2>Registro Bimestral</h2>

            {fundamentos.map((item, index) => (
              <article key={index}>
                {item?.titulo && <h3>{item.titulo}</h3>}
                {item?.conceitos && <p><strong>Conceitos estudados:</strong> {item.conceitos}</p>}
                {item?.sintese && <p><strong>Síntese:</strong> {item.sintese}</p>}
              </article>
            ))}
          </section>
        )}

        {participacao.length > 0 && (
          <section id="participacao">
            <h2>Participação em Sala de Aula — Registro Bimestral</h2>

            {participacao.map((item, index) => (
              <article key={index}>
                {item?.titulo && <h3>{item.titulo}</h3>}
                <ul>
                  {item?.atividades && <li><strong>Registro de atividades:</strong> {item.atividades}</li>}
                  {item?.reflexao && <li><strong>Reflexão prática:</strong> {item.reflexao}</li>}
                  {item?.autoavaliacao && <li><strong>Autoavaliação:</strong> {item.autoavaliacao}</li>}
                </ul>
              </article>
            ))}
          </section>
        )}

        {projetos.length > 0 && (
          <section id="projetos">
            <h2>Projetos</h2>

            {projetos.map((projeto, index) => (
              <article key={index}>
                {projeto?.titulo && <h3>{projeto.titulo}</h3>}
                {projeto?.descricao && <p><strong>Descrição das atividades:</strong> {projeto.descricao}</p>}
                {projeto?.competencias && <p><strong>Competências desenvolvidas:</strong> {projeto.competencias}</p>}
                {projeto?.imagem && (
                  <figure>
                    <img src={projeto.imagem} alt={projeto.alt || ''} width="600" />
                    {projeto?.legenda && <figcaption>{projeto.legenda}</figcaption>}
                  </figure>
                )}
              </article>
            ))}
          </section>
        )}

        {conteudo.reflexaoCritica && (
          <section id="reflexao-critica">
            <h2>Reflexão</h2>
            <article>
              {reflexaoCritica.aprendizado && (
                <>
                  <h3></h3>
                  <p>{reflexaoCritica.aprendizado}</p>
                </>
              )}

              {reflexaoCritica.desafios && (
                <>
                  <h3>Momentos desafiadores e resiliência</h3>
                  <p>{reflexaoCritica.desafios}</p>
                </>
              )}

              {reflexaoCritica.melhorias && (
                <>
                  <h3>Melhorias necessárias</h3>
                  <p>{reflexaoCritica.melhorias}</p>
                </>
              )}

              {reflexaoCritica.aplicacao && (
                <>
                  <h3>Aplicação prática do conhecimento</h3>
                  <p>{reflexaoCritica.aplicacao}</p>
                </>
              )}
            </article>
          </section>
        )}

        {conteudo.vida && (
          <section id="vida">
            <h2> Aprendizados</h2>
            <article>
              {vida.influencia && (
                <>
                  <h3></h3>
                  <p>{vida.influencia}</p>
                </>
              )}

              {vida.habilidades && (
                <>
                  <h3>Habilidades desenvolvidas para o futuro pessoal e profissional</h3>
                  <p>{vida.habilidades}</p>
                </>
              )}

              {vida.preparacao && (
                <>
                  <h3>Como os desafios superados me prepararam para novas etapas</h3>
                  <p>{vida.preparacao}</p>
                </>
              )}

              {vida.experiencias && (
                <>
                  <h3>Reflexão sobre as experiências vividas</h3>
                  <p>{vida.experiencias}</p>
                </>
              )}
            </article>
          </section>
        )}
      </main>
    </div>
  );
}
