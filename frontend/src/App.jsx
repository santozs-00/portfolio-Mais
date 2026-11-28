import { useEffect, useState } from 'react';
import Login from './pages/Login.jsx';
import Selecao from './pages/Selecao.jsx';
import SelecaoSenai from './pages/SelecaoSenai.jsx';
import SelecaoSesi from './pages/SelecaoSesi.jsx';
import TesteBackEnd from './pages/senai/TesteBackEnd.jsx';
import InteracaoApis from './pages/senai/InteracaoApis.jsx';
import ProjetoFrontEnd from './pages/senai/ProjetoFrontEnd.jsx';
import ProjetoBackEnd from './pages/senai/ProjetoBackEnd.jsx';
import DesenvolvimentoApis from './pages/senai/DesenvolvimentoApis.jsx';
import BancoDeDados from './pages/senai/BancoDeDados.jsx';
import CodificacaoFrontEnd from './pages/senai/CodificacaoFrontEnd.jsx';
import CodificacaoBackEnd from './pages/senai/CodificacaoBackEnd.jsx';
import Matematica from './pages/sesi/Matematica.jsx';
import Linguagens from './pages/sesi/Linguagens.jsx';
import Naturezas from './pages/sesi/Naturezas.jsx';
import Humanas from './pages/sesi/Humanas.jsx';
import { lerSessao, salvarSessao } from './services/api.js';

const PORTFOLIOS_SENAI = {
  'teste-back-end': TesteBackEnd,
  'interacao-apis': InteracaoApis,
  'projeto-front-end': ProjetoFrontEnd,
  'projeto-back-end': ProjetoBackEnd,
  'desenvolvimento-apis': DesenvolvimentoApis,
  'banco-de-dados': BancoDeDados,
  'codificacao-front-end': CodificacaoFrontEnd,
  'codificacao-back-end': CodificacaoBackEnd
};

const PORTFOLIOS_SESI = {
  matematica: Matematica,
  linguagens: Linguagens,
  naturezas: Naturezas,
  humanas: Humanas
};

export default function App() {
  const [sessao, setSessao] = useState(lerSessao);
  const [pagina, setPagina] = useState(() => (lerSessao() ? 'selecao' : 'login'));
  const [tipo, setTipo] = useState('SESI');
  const [materiaSelecionada, setMateriaSelecionada] = useState(null);

  function sair() {
    salvarSessao(null);
    setSessao(null);
    setPagina('login');
  }

  useEffect(() => {
    window.addEventListener('santozs:sessao-expirada', sair);
    return () => window.removeEventListener('santozs:sessao-expirada', sair);
  }, []);

  function entrar(novaSessao) {
    salvarSessao(novaSessao);
    setSessao(novaSessao);
    setPagina('selecao');
  }

  if (!sessao || pagina === 'login') {
    return <Login onEntrar={entrar} />;
  }

  if (pagina === 'selecao') {
    return (
      <Selecao
        usuario={sessao.usuario}
        onVoltar={sair}
        onSelecionar={(escola) => {
          setTipo(escola);
          setMateriaSelecionada(null);
          setPagina(escola === 'SENAI' ? 'selecao-senai' : 'selecao-sesi');
        }}
      />
    );
  }

  if (pagina === 'selecao-senai') {
    return (
      <SelecaoSenai
        onVoltar={() => setPagina('selecao')}
        onSelecionarMateria={(materia) => {
          setTipo('SENAI');
          setMateriaSelecionada(materia);
          setPagina('portfolio');
        }}
      />
    );
  }

  if (pagina === 'selecao-sesi') {
    return (
      <SelecaoSesi
        onVoltar={() => setPagina('selecao')}
        onSelecionarMateria={(materia) => {
          setTipo('SESI');
          setMateriaSelecionada(materia);
          setPagina('portfolio');
        }}
      />
    );
  }

  const mapaPortfolios = tipo === 'SENAI' ? PORTFOLIOS_SENAI : PORTFOLIOS_SESI;
  const ComponentePortfolio =
    (materiaSelecionada && mapaPortfolios[materiaSelecionada.id]) ||
    Object.values(mapaPortfolios)[0];

  return (
    <ComponentePortfolio
      onVoltar={() => setPagina(tipo === 'SENAI' ? 'selecao-senai' : 'selecao-sesi')}
    />
  );
}
