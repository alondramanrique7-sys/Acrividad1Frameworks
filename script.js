const { createApp } = Vue;

createApp({
    data() {
        return {
            inventario: [
                { nombre: 'Manzana', cantidad: 5, precio: 5 },
                { nombre: 'Fresa', cantidad: 10, precio: 10 }
            ],
            nuevaFruta: {
                nombre: '',
                cantidad: 0,
                precio: 0
            }
        }
    },
    
    methods: {
        agregarFruta() {
            if (this.nuevaFruta.nombre !== '') {
                this.inventario.push({ ...this.nuevaFruta });
                this.nuevaFruta.nombre = '';
                this.nuevaFruta.cantidad = 0;
                this.nuevaFruta.precio = 0;
            }
        },
        eliminarItem(index) {
            this.inventario.splice(index, 1);
        }
    },
    computed: {
        totalFrutas() {
            return this.inventario.reduce((acc, item) => acc + item.cantidad, 0);
        },
        subtotal() {
            return this.inventario.reduce((acc, item) => acc + (item.cantidad * item.precio), 0);
        },
        iva() {
            return this.subtotal * 0.16;
        },
        total() {
            return this.subtotal + this.iva;
        }
    }
}).mount('#app');