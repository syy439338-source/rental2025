<template>
    <div>
        <div>
            <h1>Product Page</h1>
            <v-btn color="purple" @click="openAdd">
                <v-icon icon="mdi-plus-circle" /> 
                Add Product
            </v-btn>
        </div>

        <div>
            <v-table density="compact">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Cost</th>
                        <th style="width:200px">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="doc in productList" :key="doc.id">
                        <td>{{ doc.id }}</td>
                        <td>{{ doc.name }}</td>
                        <td>{{ doc.price }}</td>
                        <td>{{ doc.cost }}</td>

                        <td>
                            <!-- DELETE -->
                            <v-btn color="pink" icon="mdi-delete" @click="handleDelete(doc.id)"></v-btn>

                            <!-- EDIT -->
                            <v-btn color="blue" icon="mdi-pencil" @click="openEdit(doc)"></v-btn>

                            <!-- DETAIL -->
                            <v-btn color="green" icon="mdi-details" @click="goDetail(doc.id)"></v-btn>
                        </td>
                    </tr>
                </tbody>
            </v-table>
        </div>

        <!-- Dialog -->
        <v-dialog v-model="dialog" max-width="600">
            <v-card :title="dialogTitle">

                <v-card-text>
                    <v-form ref="form">

                        <v-text-field
                            v-model="productDoc.name"
                            label="Product Name"
                            :rules="namerule"
                            :readonly="isDetailMode"
                            required
                        />

                        <v-text-field
                            v-model="productDoc.price"
                            label="Price"
                            type="number"
                            :rules="pricerule"
                            :readonly="isDetailMode"
                            required
                        />

                        <v-text-field
                            v-model="productDoc.cost"
                            label="Cost"
                            type="number"
                            :readonly="isDetailMode"
                            required
                        />

                    </v-form>
                </v-card-text>

                <v-divider />

                <v-card-actions>
                    <v-spacer />
                    <v-btn text="Close" variant="plain" @click="closeDialog"></v-btn>

                    <v-btn
                        v-if="action !== 'detail'"
                        color="primary"
                        text="Save"
                        variant="tonal"
                        @click="submit"
                    ></v-btn>
                </v-card-actions>
            </v-card>
        </v-dialog>

    </div>
</template>
<script>
export default {
    data() {
        return {
            dialog: false,
            action: "add",   // add | edit | detail

            productDoc: {
                id: "",
                name: "",
                price: "",
                cost: ""
            },

            productList: [
                { id: 1, name: "Coca Cola", price: 12, cost: 10 },
                { id: 2, name: "Sting", price: 10, cost: 8 },
            ],

            namerule: [
                v => !!v || "Name is required",
                v => (v && v.length >= 3) || "Length invalid"
            ],
            pricerule: [
                v => (v && v > 0) || "Price must be greater than 0"
            ],
        }
    },

   computed: {
    dialogTitle() {
        if (this.action === "add") return "Add Product";
        if (this.action === "edit") return "Edit Product";
        if (this.action === "detail") return "Product Details";

        return ""; // ✅ Add this fallback return to fix ESLint error
    },


        isDetailMode() {
            return this.action === "detail";
        }
    },

    methods: {

        // OPEN ADD
        openAdd() {
            this.action = "add";
            this.dialog = true;
            this.resetForm();
        },

        // OPEN EDIT
        openEdit(item) {
            this.action = "edit";
            this.dialog = true;
            this.productDoc = { ...item };
        },

        // OPEN DETAIL
        openDetail(item) {
            this.action = "detail";
            this.dialog = true;
            this.productDoc = { ...item };
        },

        // DELETE
        handleDelete(id) {
            this.productList = this.productList.filter(p => p.id !== id);
        },

        // SUBMIT ADD / EDIT
        submit() {
            this.$refs.form.validate().then(res => {
                if (!res.valid) return;

                if (this.action === "add") {
                    this.productDoc.id = this.productList.length + 1;
                    this.productList.push({ ...this.productDoc });

                } else if (this.action === "edit") {
                    let index = this.productList.findIndex(x => x.id === this.productDoc.id);
                    this.productList[index] = { ...this.productDoc };
                }

                this.closeDialog();
            });
        },

        closeDialog() {
            this.dialog = false;
        },

        resetForm() {
            this.productDoc = { id: "", name: "", price: "", cost: "" };
            if (this.$refs.form) this.$refs.form.reset();
        },
        goDetail(id) {
    this.$router.push(`/product/${id}`);
}

    }
}
</script>
