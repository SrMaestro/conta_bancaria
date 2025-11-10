import { log } from "console";
import { Conta } from "./Conta";

export class ContaCorrente extends Conta {
    private _limite: number;

    // Definindo o construtor
    constructor(numero: number, agencia: number, tipo: number, titular: string, saldo: number, limite: number) {
        super(numero, agencia, tipo, titular, saldo)// construtor da classe super
        this._limite = limite;
    }

    public get limite() {
        return this._limite;
    }


    public set limite(limite: number) {
        this._limite = limite
    }

    // visibilidade sujeito retorno
    public sacar(valor: number): boolean {
        // verifica se e possivel sacar
        if ((this.saldo + this._limite) < valor) {
            console.log("\n saldo insuficiente");
        }

        this.saldo -= valor
        return true
    }

    public visualizar(): void {
        super.visualizar()
        console.log("Limite " + this._limite.toFixed(2));
        
    }



}