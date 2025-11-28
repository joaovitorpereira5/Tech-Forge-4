class Pagamento {
    processar(): void {
        console.log("Processando pagamento...");
    }
}

class PagamentoCartao extends Pagamento {
    numeroCartao: string;

    constructor(numeroCartao: string) {
        super();
        this.numeroCartao = numeroCartao;
    }

    processar(): void {
        if (this.validarCartao()) {
            console.log("Pagamento com cartão processado com sucesso");
        } else {
            console.log("Número do cartão inválido");
        }
    }

    private validarCartao(): boolean {
        return this.numeroCartao.length === 16;
    }
}

class PagamentoBoleto extends Pagamento {
    processar(): void {
        const codigoBoleto = this.gerarCodigoBoleto();
        console.log(`Boleto gerado: ${codigoBoleto}`);
    }

    private gerarCodigoBoleto(): string {
        return Math.random().toString(36).substring(2, 15).toUpperCase();
    }
}

function processarPagamentos(pagamentos: Pagamento[]): void {
    pagamentos.forEach(pagamento => {
        pagamento.processar();
    });
}
