class Animal {
    private energia: number;

    constructor(energiaInicial: number) {
        this.energia = energiaInicial;
    }

    comer(): void {
        this.energia += 10;
    }

    statusEnergia(): void {
        console.log(`Energia: ${this.energia}`);
    }

    protected getEnergia(): number {
        return this.energia;
    }

    protected setEnergia(valor: number): void {
        this.energia = valor;
    }
}

class Leao extends Animal {
    comer(): void {
        console.log("Leão caçando...");
        this.setEnergia(this.getEnergia() - 10);
        console.log("Leão se alimentando...");
        this.setEnergia(this.getEnergia() + 20);
    }
}

class Passaro extends Animal {
    comer(): void {
        console.log("Pássaro se alimentando...");
        this.setEnergia(this.getEnergia() + 10);
    }
}
