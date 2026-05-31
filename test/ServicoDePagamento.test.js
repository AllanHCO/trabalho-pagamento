const assert = require('assert');
const ServicoDePagamento = require('../src/ServicoDePagamento');

describe('ServicoDePagamento', function () {

  it('testa pagamento caro', function () {
    let servico = new ServicoDePagamento();
    servico.pagar('0987-7656-3475', 'Samar', 156.87);
    let r = servico.consultarUltimoPagamento();

    assert.equal(r.codigoBarras, '0987-7656-3475');
    assert.equal(r.empresa, 'Samar');
    assert.equal(r.valor, 156.87);
    assert.equal(r.categoria, 'cara');
  });

  it('testa pagamento padrao', function () {
    let servico = new ServicoDePagamento();
    servico.pagar('1234', 'CPFL', 45.90);
    let r = servico.consultarUltimoPagamento();

    assert.equal(r.categoria, 'padrão');
    assert.equal(r.valor, 45.90);
  });

  it('pega o ultimo quando tem mais de um', function () {
    let servico = new ServicoDePagamento();
    servico.pagar('111', 'Empresa1', 20);
    servico.pagar('222', 'Empresa2', 200);
    servico.pagar('333', 'Empresa3', 15);

    let r = servico.consultarUltimoPagamento();
    assert.equal(r.codigoBarras, '333');
    assert.equal(r.empresa, 'Empresa3');
  });

});
