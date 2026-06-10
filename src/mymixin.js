export const mymixin={
    created(){
        let vm=this;
        vm.username="Lichhi";
        vm.email="Lichhi@gmail.com";
    },
    methods: {
        changeUsername(username){
            let vm=this;
            vm.username=username;
        }
    },
    data() {
        return {
            username:"",
            email:""
        }
    },
}