abstract class Inventory {
    abstract addItem(item: string, quantity: number): void;
    abstract removeItem(item: string): void;
    abstract getInventory(): Record<string, number>;
}

class WarehouseInventory extends Inventory {
    private items: Record<string, number>;

    constructor() {
        super();
        this.items = {};
    }

    addItem(item: string, quantity: number): void {
        if (this.items[item]) {
            this.items[item] += quantity;
        } else {
            this.items[item] = quantity;
        }
    }

    removeItem(item: string): void {
        delete this.items[item];
    }

    getInventory(): Record<string, number> {
        return this.items;
    }
}

class StoreInventory extends Inventory {
    private items: Record<string, number>;
    private readonly maxQuantityPerItem = 10;

    constructor() {
        super();
        this.items = {};
    }

    addItem(item: string, quantity: number): void {
        const currentQuantity = this.items[item] || 0;
        const newQuantity = currentQuantity + quantity;

        if (newQuantity <= this.maxQuantityPerItem) {
            this.items[item] = newQuantity;
        } else {
            console.log(`Não é possível adicionar ${quantity} unidades de ${item}. Limite máximo: ${this.maxQuantityPerItem}`);
            this.items[item] = this.maxQuantityPerItem;
        }
    }

    removeItem(item: string): void {
        delete this.items[item];
    }

    getInventory(): Record<string, number> {
        return this.items;
    }
}
