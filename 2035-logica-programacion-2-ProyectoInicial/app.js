let listaNumerosSorteados = [];
let max_num = 10;
let numero_secreto;
let intentos =0;


condiciones_iniciales();

function condiciones_iniciales()
    {         
        element_text('h1', 'Juego del numero secreto');
        element_text('p', `Escoge un numero del 1 al ${max_num}`);
        numero_secreto = generar_numeroSecreto();
         console.log(numero_secreto);
        console.log(typeof(numero_secreto));
        console.log(listaNumerosSorteados);
        intentos =1;       
    }
function element_text(elemento, texto)  //solo eventos
    {
        let elementoHTML = document.querySelector(elemento);
        elementoHTML.innerHTML = texto;
        return;
    }//funcion texts de HTML elements

function verificarIntento()
    {
        let valor_usuario = parseInt(document.getElementById('valor_usuario').value);
        if(numero_secreto === valor_usuario)
            {
                element_text('p', `Haz acertado el número secreto en ${intentos} ${intentos>1? 'intentos' : 'intento'}!`);
                document.getElementById('reiniciar').removeAttribute('disabled');
            }
        else{                
                if(valor_usuario < numero_secreto){
                        element_text('p', 'Es mayor!'); 
                    }                
                else { element_text('p', 'Es menor!'); }     
                intentos++;
                limpiarCaja();    
                //console.log(intentos);          
            }       
        return;
    }
function nuevoJuego()
    {
        limpiarCaja();
        condiciones_iniciales();
        document.getElementById('reiniciar').setAttribute('disabled', 'true');
    }
function limpiarCaja()
    {
        let valor_caja = document.querySelector('#valor_usuario').value = '';

    }
function generar_numeroSecreto()
    {
        let numeroSecreto_fun = Math.floor(Math.random()*max_num)+1;
        //
        if(listaNumerosSorteados.length == max_num)
                {
                    element_text('p', 'Se ha alzanzado el límite de números DX')
                }
        else {

            if (listaNumerosSorteados.includes(numeroSecreto_fun)) {
                return generar_numeroSecreto();
                }
            else {
                listaNumerosSorteados.push(numeroSecreto_fun);
                return numeroSecreto_fun;
                }
        }
    }