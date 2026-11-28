const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');
const { gerarToken } = require('../src/middlewares/auth');

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

describe('API Santozs - Testes automatizados', () => {
  it('GET /api/health deve retornar status 200 e { status: "ok" }', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();

    assert.equal(res.status, 200);
    assert.deepEqual(body, { status: 'ok' });
  });

  it('POST /api/auth/login deve retornar 400 quando usuário ou senha não forem informados', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ usuario: '', senha: '' })
    });
    const body = await res.json();

    assert.equal(res.status, 400);
    assert.equal(body.erro, 'Informe usuário e senha.');
  });

  it('GET /api/portfolios deve retornar 401 sem token de autenticação', async () => {
    const res = await fetch(`${baseUrl}/api/portfolios`);
    const body = await res.json();

    assert.equal(res.status, 401);
    assert.equal(body.erro, 'Token não informado.');
  });

  it('GET /api/portfolios deve retornar 401 com token inválido', async () => {
    const res = await fetch(`${baseUrl}/api/portfolios`, {
      headers: { Authorization: 'Bearer token-invalido' }
    });
    const body = await res.json();

    assert.equal(res.status, 401);
    assert.equal(body.erro, 'Token inválido ou expirado.');
  });

  it('GET /api/rota-inexistente deve retornar 404', async () => {
    const res = await fetch(`${baseUrl}/api/rota-inexistente`);
    const body = await res.json();

    assert.equal(res.status, 404);
    assert.equal(body.erro, 'Rota não encontrada');
  });

  it('gerarToken deve criar um JWT válido para o usuário', () => {
    const token = gerarToken({ id: 1 });
    assert.equal(typeof token, 'string');
    assert.equal(token.split('.').length, 3);
  });
});
