// DEMONSTRAÇÃO: finge ser o Google Apps Script. Todos os dados abaixo são INVENTADOS.
(function () {
  const sorteio = (function (s) { return () => (s = (s * 48271) % 2147483647) / 2147483647; })(20260101);
  const um = l => l[Math.floor(sorteio() * l.length)];
  const num = (a, b) => a + Math.floor(sorteio() * (b - a + 1));
  const dois = n => String(n).padStart(2, '0');

  const NOMES_F = ['Alice', 'Beatriz', 'Clara', 'Elisa', 'Heloísa', 'Isadora', 'Lara', 'Lívia', 'Manuela', 'Sofia', 'Valentina', 'Yasmin'];
  const NOMES_M = ['Arthur', 'Bernardo', 'Davi', 'Enzo', 'Gabriel', 'Heitor', 'Lorenzo', 'Miguel', 'Noah', 'Pietro', 'Samuel', 'Theo'];
  const SOBRE = ['Almeida', 'Barbosa', 'Cardoso', 'Dias', 'Esteves', 'Figueira', 'Guimarães', 'Lacerda', 'Moreira', 'Nogueira', 'Pacheco', 'Queiroz', 'Sampaio', 'Teles', 'Vasconcelos'];
  const ADULTAS = ['Adriana', 'Carolina', 'Fabiana', 'Juliana', 'Patrícia', 'Vanessa'];
  const ADULTOS = ['André', 'Bruno', 'Diego', 'Leandro', 'Marcelo', 'Rafael'];
  const BAIRROS = ['Bairro Novo', 'Centro', 'Jardim das Flores', 'Vila Verde'];

  const TURMAS = [];
  for (let ano = 1; ano <= 9; ano++) ['01', '02'].forEach(t => TURMAS.push({ ano: ano, turma: ano + t, turno: ano <= 5 ? 'TARDE' : 'MANHÃ' }));

  const ANO = new Date().getFullYear();
  const alunos = [];
  TURMAS.forEach(tm => {
    const lista = [];
    for (let i = 0; i < num(18, 24); i++) {
      const sexo = sorteio() < .5 ? 'F' : 'M';
      const familia = um(SOBRE) + ' ' + um(SOBRE);
      const idade = tm.ano + 5 + (sorteio() < .1 ? 1 : 0);
      lista.push({
        nome: (um(sexo === 'F' ? NOMES_F : NOMES_M) + ' ' + familia).toUpperCase(),
        sexo: sexo === 'F' ? 'FEMININO' : 'MASCULINO', idade: String(idade),
        nasc: dois(num(1, 28)) + '/' + dois(num(1, 12)) + '/' + (ANO - idade),
        fil1: (um(ADULTAS) + ' ' + familia).toUpperCase(), fil2: sorteio() < .8 ? (um(ADULTOS) + ' ' + familia).toUpperCase() : '',
        tel: '(00) 90000-' + String(num(0, 9999)).padStart(4, '0'), bairro: um(BAIRROS).toUpperCase(),
        bolsa: sorteio() < .25 ? 'SIM' : 'NÃO', pcd: sorteio() < .07 ? 'SIM' : 'NÃO', int: sorteio() < .2 ? 'SIM' : 'NÃO',
        status: sorteio() < .04 ? 'TRANSFERIDO' : 'ATIVO'
      });
    }
    lista.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    lista.forEach((a, i) => alunos.push(Object.assign(a, {
      lin: alunos.length + 2, num: String(i + 1), turma: tm.turma, ano: tm.ano + 'º ANO', turno: tm.turno,
      sitIni: 'MATRICULADO', dataMat: '0' + num(1, 9) + '/02/' + ANO, dataFim: '', resFinal: '', obs: '',
      inep: String(100000000000 + alunos.length)
    })));
  });

  const CAB = { 'ANO LETIVO': () => String(ANO), 'TURNO': 'turno', 'TURMA (NOME)': 'turma', 'ANO ESCOLARIDADE': 'ano', 'NÚMERO': 'num', 'NOME': 'nome',
    'DATA DE NASCIMENTO': 'nasc', 'SEXO': 'sexo', 'IDADE': 'idade', 'FILIAÇÃO 01': 'fil1', 'FILIAÇÃO 02': 'fil2', 'NÚMERO(S) DE TELEFONE(S)': 'tel',
    'ENDEREÇO (BAIRRO)': 'bairro', 'BOLSA FAMÍLIA': 'bolsa', 'POSSUI DEFICIÊNCIA': 'pcd', 'DATA DA MATRÍCULA': 'dataMat', 'SITUAÇÃO ANUAL FINAL': 'status' };
  const celula = (a, k) => typeof CAB[k] === 'function' ? CAB[k]() : a[CAB[k]];

  const RESPOSTAS = {
    getMinhaPermissao: () => ({ email: 'admin@example.com', url: '', contaN: -1, perfil: 'ADMIN', todos: true, turnos: [], turmas: [],
      soTurno: false, modelo: '', soIntegral: false, bloq: [], mensagem: true, inclusao: true, arquivos: true, secretaria: true, xerox: 'OPERADOR',
      calendario: true, equipe: true, reunioes: true, merenda: true, merCad: 'SIM', atestados: true, pdf: true, horario2027: true,
      pedag: true, instagram: true, patrimonio: true, censo: true, anoLetivo: null }),
    getDados: () => alunos,
    getAluno: lin => Object.keys(CAB).map(k => [k, celula(alunos[lin - 2] || {}, k) || '']),
    getCabecalhos: () => Object.keys(CAB),
    getExportacao: lins => lins.map(l => Object.keys(CAB).map(k => celula(alunos[l - 2] || {}, k) || '')),
    getUniformes: () => [],
    getGuardaTermo: () => ({ lista: [], guardaNomes: [] }),
    getStatusSistemaRede: () => null
  };

  window.DEMO_RESPOSTAS = RESPOSTAS;

  function corredor() {
    let ok = null, ko = null, extra;
    const p = new Proxy({}, { get(_, k) {
      if (k === 'withSuccessHandler') return f => { ok = f; return p; };
      if (k === 'withFailureHandler') return f => { ko = f; return p; };
      if (k === 'withUserObject') return o => { extra = o; return p; };
      return (...args) => {
        let nome = String(k), dados = args;
        if (nome === 'api') { nome = args[1]; dados = args[2] || []; } // o painel pede tudo por api(token, função, argumentos)
        setTimeout(() => {
          if (RESPOSTAS[nome]) { if (ok) ok(RESPOSTAS[nome](...dados), extra); }
          else if ((window.SEM_RESPOSTA = window.SEM_RESPOSTA || []).push(nome) && ko) ko(new Error('Disponível só no painel completo (esta é uma demonstração).'), extra);
        }, 150);
      };
    } });
    return p;
  }

  window.google = { script: {
    get run() { return corredor(); },
    url: { getLocation: f => f({ parameter: {} }) },
    history: { push() {}, replace() {}, setChangeHandler() {} }
  } };
  try { localStorage.clear(); localStorage.setItem('painelToken', 'demonstracao'); } catch (e) {}

  addEventListener('DOMContentLoaded', () => {
    const faixa = document.createElement('div');
    faixa.textContent = 'Demonstração · todos os nomes e dados são inventados';
    faixa.style.cssText = 'background:#fef3c7;color:#92400e;text-align:center;font:600 13px sans-serif;padding:6px';
    document.body.prepend(faixa);
  });
})();
