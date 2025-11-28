class Agenda {
    compromissos: string[];

    constructor() {
        this.compromissos = [];
    }

    adicionarCompromisso(compromisso: string): void {
        this.compromissos.push(compromisso);
        console.log(`Compromisso adicionado: "${compromisso}"`);
    }

    listarCompromissos(): void {
        console.log("\n--- COMPROMISSOS AGENDADOS ---");
        if (this.compromissos.length === 0) {
            console.log("Nenhum compromisso agendado.");
            return;
        }

        this.compromissos.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
        console.log("------------------------------");
    }
}