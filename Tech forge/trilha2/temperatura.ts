class Temperatura {
    valor: number;

    constructor(valorCelsius: number) {
        this.valor = valorCelsius;
    }

    converterParaFahrenheit(): number {
        const fahrenheit = (this.valor * 9/5) + 32;
        return parseFloat(fahrenheit.toFixed(2));
    }

    converterParaKelvin(): number {
        const kelvin = this.valor + 273.15;
        return parseFloat(kelvin.toFixed(2));
    }
}