import { Conta } from "../model/Conta";
import { ContaRepository } from "../repository/ContaRepository";
import { colors } from "../util/Colors";

export class ContaController implements ContaRepository {

    private listaContas: Array<Conta> = new Array<Conta>();
    numero: number = 0;

    procurarPorNumero(numero: number): void {
        let buscaConta = this.buscarArray(numero);

        if (buscaConta != null) {
            buscaConta.visualizar();
        } else {
            console.log(colors.fg.red, "\n Conta numero : " + numero + " nao foi encontrada!", colors.reset);

        }
    }
    listarTodas(): void {
        for (let conta of this.listaContas) {
            conta.visualizar();
        };
    }
    cadastrar(conta: Conta): void {
        this.listaContas.push(conta);
        console.log(colors.fg.green, "\n Conta numero : " + conta.numero + " foi criada com sucesso", colors.reset);

    }
    atualizar(conta: Conta): void {
        let buscaConta = this.buscarArray(conta.numero);

        if (buscaConta != null) {
            this.listaContas[this.listaContas.indexOf(buscaConta)] = conta;
            console.log(colors.fg.green, "\nA Conta numero: " + conta.numero +
                " foi atualizada com sucesso!", colors.reset);
        } else {
            console.log(colors.fg.red, "\nA Conta numero: " + conta.numero +
                " não foi encontrada!", colors.reset);
        }
    }
    deletar(numero: number): void {
        let buscaConta = this.buscarArray(numero);

        if (buscaConta != null) {
            this.listaContas.splice(this.listaContas.indexOf(buscaConta), 1);
            console.log(colors.fg.green, "\nA Conta numero: " + numero +
                " foi apagada com sucesso!", colors.reset);
        } else {
            console.log(colors.fg.red, "\nA Conta numero: " + numero +
                " não foi encontrada!", colors.reset);
        }
    }
    sacar(numero: number, valor: number): void {
        let conta = this.buscarArray(numero);

        if (conta?.sacar(valor) == true) {
            console.log(colors.fg.green, "\nO saque na Conta numero: " + numero + "foi efetuadao com seucesso", colors.reset);
        } else {
            console.log(colors.fg.red, "\nO saque na Conta numero: " + numero + "nao foi encontrado", colors.reset);

        }
    }
    depositar(numero: number, valor: number): void {
        let conta = this.buscarArray(numero);

        if (conta != null) {
            conta.depositar(valor);
            console.log(colors.fg.green, "\nO Depósito na Conta numero: " + numero +
                " foi efetuado com sucesso!", colors.reset);
        } else {
            console.log(colors.fg.red, "\nA Conta numero: " + numero +
                " não foi encontrada!", colors.reset);
        }

    }
    transferir(numeroOrigem: number, numeroDestino: number, valor: number): void {

        let contaOrigem = this.buscarArray(numeroOrigem);
        let contaDestino = this.buscarArray(numeroDestino);

        if (contaOrigem != null && contaDestino != null) {
            if (contaOrigem.sacar(valor) == true) {
                contaDestino.depositar(valor);
                console.log(colors.fg.green, "\nA Transferência da Conta numero: " + numeroOrigem +
                    " para a Conta numero: " + numeroDestino + " foi efetuada com sucesso!", colors.reset);
            }
        } else {
            console.log(colors.fg.red, "\nA Conta numero: " + numeroOrigem +
                " e/ou a Conta numero: " + numeroDestino + " não foram encontradas!", colors.reset);
        }

    }

    public gerarNumero(): number {
        return ++this.numero
    }

    //checa se uma Conta existe
    public buscarArray(numero: number): Conta | null {
        for (let conta of this.listaContas) {
            if (conta.numero === numero)
                return conta;
        }
        return null
    }


}