class DIContainer {
    constructor() {
        this.services = {};
    }

    register(name, service) {
        this.services[name] = service;
    }

    resolve(name) {
        if (this.services[name]) {
            return this.services[name];
        }

        console.log("Сервис не найден: " + name);
        return null;
    }
}


class ProductService {
    constructor() {
        this.products = [];
    }

    addProduct(name, price) {
        this.products.push({
            name: name,
            price: price
        });
    }

    getProducts() {
        return this.products;
    }
}


class LoggerService {
    log(message) {
        console.log(message);
    }
}


class ShopService {
    constructor(productService, loggerService) {
        this.productService = productService;
        this.loggerService = loggerService;
    }

    addProduct(name, price) {
        this.productService.addProduct(name, price);

        this.loggerService.log(
            "Добавлен товар: " + name
        );
    }

    showProducts() {
        const products = this.productService.getProducts();

        console.log("\nСПИСОК ТОВАРОВ");

        for (let i = 0; i < products.length; i++) {
            console.log(
                (i + 1) + ". " +
                products[i].name +
                " - " +
                products[i].price +
                " рублей"
            );
        }
    }
}


const container = new DIContainer();


container.register("products", new ProductService());
container.register("logger", new LoggerService());


const products = container.resolve("products");
const logger = container.resolve("logger");


const shop = new ShopService(products, logger);


shop.addProduct("Ноутбук", 75000);
shop.addProduct("Мышка", 1500);
shop.addProduct("Клавиатура", 3000);


shop.showProducts();