<template>
    <div class="page">
        <h1>Product Details</h1>

        <v-card class="mx-auto" max-width="500">
            <v-card-text>
                <p><strong>ID:</strong> {{ product.id }}</p>
                <p><strong>Name:</strong> {{ product.name }}</p>
                <p><strong>Price:</strong> {{ product.price }}</p>
                <p><strong>Cost:</strong> {{ product.cost }}</p>
            </v-card-text>

            <v-card-actions>
                <v-btn color="blue" @click="goBack">Back</v-btn>
            </v-card-actions>
        </v-card>
    </div>
</template>

<script>
export default {
    props: ["id"],

    data() {
        return {
            product: {}
        }
    },

    mounted() {
        this.loadProduct();
    },

    methods: {
        loadProduct() {
            // Simulate data (you can replace with API later)
            const productList = [
                { id: 1, name: "Coca Cola", price: 12, cost: 10 },
                { id: 2, name: "Sting", price: 10, cost: 8 }
            ];

            this.product = productList.find(p => p.id == this.id);
        },

        goBack() {
            this.$router.push('/product');
        }
    }
}
</script>

<style>
.page {
    padding: 20px;
}
</style>
