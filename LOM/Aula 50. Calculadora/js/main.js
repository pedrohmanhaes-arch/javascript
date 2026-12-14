function criaCalculadora(){
    
    return {
        display: document.querySelector('.display'),

       

        inicia(){
            this.cliqueBotoes();
            this.pressionaEnter();
        },

        btnParaDisplay(valor){
            this.display.value += valor;
        },

        realizaConta(){
            let conta = this.display.value;

            try{
                conta = eval(conta);

            if (conta === undefined || conta === null || Number.isNaN(conta)){
                alert('Conta inválida');
                return;
            }
            if (!Number.isFinite(conta)){
                alert('Conta inválida');
                 return;
            }

                this.display.value = String(conta);
            } catch(e){
                alert('Conta inválida');
                return
            }
        },

        pressionaEnter(){
            document.addEventListener('keydown', e => {
                if(e.key === 'Enter'){
                    e.preventDefault();
                    this.realizaConta();
                }
            });
        },

         clearDisplay(){
            this.display.value = '';
        },

        apagaUm(){
            this.display.value = this.display.value.slice(0, -1)
        },

        cliqueBotoes(){
            document.addEventListener('click', e =>{
                const el = e.target;

                if(el.classList.contains('btn-num')) {
                    this.btnParaDisplay(el.innerText)
                }

                if(el.classList.contains('btn-clear')){
                    this.clearDisplay();
                }

                if(el.classList.contains('btn-del')){
                    this.apagaUm()
                }

                if(el.classList.contains('btn-eq')){
                    this.realizaConta()
                }
            });
        },
        
    };
}

const calculadora  = criaCalculadora();
calculadora.inicia()