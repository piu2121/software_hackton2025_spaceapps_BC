'use strict'
let objetos = [];
let number_of_objects = 1;


const info = document.getElementById('model_detalhes');
const model_criacao = document.getElementById('criar_objeto');
const model_detalhes = document.getElementById('detalhar_objeto');




class residuos {
    #nome;
    #peso;
    #composicao;
    #estado;
    #objeto;
    #informacoes = [];
    constructor(nome, peso, tipo, objeto) {

        this.#nome = nome;
        this.#peso = peso;
        this.#composicao = tipo;
        this.#objeto = objeto;

    }
    #adicionar_estado(estado) {
        this.#estado = estado;

    }
    #adicionar_informacoes(info_peso_reciclado, info_eficiencia_de_reciclagem, destino_final) {

        this.#informacoes[0] = info_peso_reciclado;
        this.#informacoes[1] = info_eficiencia_de_reciclagem;
        this.#informacoes[2] = destino_final;
    }
    add_estado(estado) {
        return this.#adicionar_estado(estado);
    }
    add_informacoes(info_peso_reciclado, info_eficiencia_de_reciclagem, destino_final) {
        return this.#adicionar_informacoes(info_peso_reciclado, info_eficiencia_de_reciclagem, destino_final);

    }
    getinfo(){
        return this.#informacoes
    }

    getnome() {
        return this.#nome;
    }
    get peso() { return this.#peso; }
    get composicao() { return this.#composicao; }
    get estado() { return this.#estado; }
    get informacoes() { return this.#informacoes; }
    get objeto() { return this.#objeto; }
}
const minhafuncao = (e) => {
    const nome = e.target.getAttribute('data-nome');
    const objeto = objetos.find(obj => obj.nome === nome);
    if (!objeto) {
        alert('Objeto não encontrado!');
        return;
    }
    if (e.target.classList.contains('checkbox-concluido')) {
        objeto.add_estado('concluido');
        if (e.target.checked) {
            alert(`Checkbox marcado: ${nome} como concluído`);
        }
    } else if (e.target.classList.contains('checkbox-andamento')) {
        objeto.add_estado('andamento');
        if (e.target.checked) {
            alert(`Checkbox marcado: ${nome} como em andamento`);
        }
    } else if (e.target.classList.contains('checkbox-espera')) {
        objeto.add_estado('espera');
        if (e.target.checked) {
            alert(`Checkbox marcado: ${nome} como em espera`);
        }
    }
}

const interface_de_criacao = () => {
    model_criacao.showModal();
}

const criar_novo_residuo = () => {
    const nome = document.getElementById('name').value;
    const peso = document.getElementById('weight').value;
    const tipo = document.getElementById('type').value;
    if (!nome || !peso || !tipo) {
        alert('Por favor, preencha todos os campos.');
        return;
    }
    let conteudo = `
<div id='linha'>
    <div>${number_of_objects}</div>
    <div id="rows">
        <h3>${nome}</h3>
    </div>
    <div id="rows">
        <h3>${peso}</h3>
    </div>
    <div id="rows">
        <h3>${tipo}</h3>
    </div>
    <div><input type="checkbox" data-nome="${nome}" class="checkbox-espera" onchange="minhafuncao(event)"></div>
    <div><input type="checkbox" data-nome="${nome}" class="checkbox-andamento" onchange="minhafuncao(event)"></div>
    <div><input type="checkbox" data-nome="${nome}" class="checkbox-concluido" onchange="minhafuncao(event)"></div>
    <div><button onclick="detalhes_da_reciclagem('${nome}')">detalhe</button></div>
</div>`;
    objetos.push(new residuos(nome, peso, tipo, conteudo));
    number_of_objects += 1;
    atualizar(conteudo);
    model_criacao.close();
}

const atualizar = (novo_conteudo) => {
    const visivel = document.getElementById('interface');
    if (visivel && novo_conteudo) {
        visivel.innerHTML += novo_conteudo;
    }
}

const detalhar_residuos_info = () => {
    alert(`selecione os residuos do 1 ao ${objetos.length}`);
    detalhar_residuos();
}

const detalhar_residuos = () => {
    const detalhes_modelo = document.getElementById('detalhar_objeto');
    detalhes_modelo.showModal()
}




const fecharInterface = () => {
    model_criacao.close();

};


const finalizarDetalhes = () => {
    const detalhes_destino = document.getElementById('destino').value;
    const detalhes_taxa_de_eficiencia = document.getElementById('taxa_de_eficiencia').value;
    const detalhes_peso_reciclado = document.getElementById('peso_reciclado').value;

    if (!detalhes_destino || !detalhes_taxa_de_eficiencia || !detalhes_peso_reciclado) {
        alert('Por favor, preencha todos os campos.');
        return;
    }else{

    add_informacoes(detalhes_peso_reciclado, detalhes_taxa_de_eficiencia, detalhes_destino);
    model_detalhes.close()
    }
};
atualizar();


const detalhes_da_reciclagem = (param) => {
    let nome;
    if (typeof param === 'object' && param.target) {
        // chamada por evento
        nome = param.target.getAttribute('data-nome');
    } else {
        // chamada por string
        nome = param;
    }
    const info1 = document.getElementById('info1');
    const info2 = document.getElementById('info2');
    const info3 = document.getElementById('info3');
    const objeto = objetos.find(obj => obj.nome === nome);
    if (!objeto) {
        alert('Objeto não encontrado!');
        return;
    }
    const infoma = objeto.getinfo();
    info1.textContent = `Peso reciclado: ${infoma[0] || ''}`;
    info2.textContent = `Eficiência de reciclagem: ${infoma[1] || ''}`;
    info3.textContent = `Destino final: ${infoma[2] || ''}`;
    document.getElementById('model_detalhes').showModal();
}



/* resolver os possiveis erros depois*/