class ServicoDePagamento {
  constructor() {
    this.pagamentos = [];
  }

  pagar(codigoBarras, empresa, valor) {
    let categoria = 'padrão';
    if (valor > 100) {
      categoria = 'cara';
    }

    let pagamento = {
      codigoBarras: codigoBarras,
      empresa: empresa,
      valor: valor,
      categoria: categoria
    };

    this.pagamentos.push(pagamento);
  }

  consultarUltimoPagamento() {
    let tamanho = this.pagamentos.length;
    if (tamanho == 0) {
      return;
    }
    return this.pagamentos[tamanho - 1];
  }
}

module.exports = ServicoDePagamento;
