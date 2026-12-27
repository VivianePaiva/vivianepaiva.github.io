
// ---------- dados inventados das abas do administrador ----------
(function (R) {
  const hoje = new Date(), d2 = n => String(n).padStart(2, '0');
  const data = n => { const x = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + n); return d2(x.getDate()) + '/' + d2(x.getMonth() + 1) + '/' + x.getFullYear(); };
  const DIAS = ['SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA'];
  const HORAS = ['07:00', '07:50', '08:40', '09:50', '10:40'], HORAS_T = ['13:00', '13:50', '14:40', '15:50', '16:40'];
  const DISC = ['Português', 'Matemática', 'Ciências', 'História', 'Geografia', 'Inglês', 'Arte', 'Ed. Física'];
  const PROF = ['Clarice Fontes', 'Evandro Luz', 'Gisele Prado', 'Renato Sales', 'Talita Ramos', 'Willian Couto', 'Denise Aragão', 'Tiago Maia'];

  const equipe = PROF.concat(['Helena Nunes', 'Paula Ferraz', 'Cida Barros', 'Rita Prates']).map((nome, i) => ({
    lin: i + 2, grupo: 'Professores e apoio', nome: nome, vinculo: i % 3 ? 'Efetivo' : 'Contrato', ativo: true, situacao: 'Ativo', equipe: i % 2 ? 'Escola tarde' : 'Escola manhã',
    admissao: '0' + (1 + i % 9) + '/02/20' + (12 + i), cargo: i < 8 ? 'Professor' : ['Vice-diretora', 'Pedagoga', 'Assistente escolar', 'Pedagoga'][i - 8],
    funcao: i < 8 ? DISC[i] : '', turno: i % 2 ? 'Tarde' : 'Manhã', tp: DIAS[i % 5], email: 'pessoa' + (i + 1) + '@example.com', deslig: '', turmas: '', horario: '',
    flextipo: '', sitfunc: '', sitini: '', sitfim: '', aniv: d2(1 + i * 2) + '/' + d2(1 + i), sexo: i < 8 && i % 2 ? 'M' : 'F',
    cpf: '000.000.000-00', matricula: '0000' + (100 + i), nasc: d2(1 + i * 2) + '/' + d2(1 + i) + '/198' + (i % 10), arquivo: '', telefone: '(00) 90000-00' + d2(i + 10)
  }));
  R.getEquipe = () => ({ lista: equipe, depara: [], soTurno: [], hist: {}, lic: [], pessoais: true, podeEditar: true, admin: true, abaT: 'Equipe', abaM: 'Monitores', veInclusao: true, planilha: '#' });

  R.getAtestados = () => ({ gestor: true, eu: '', email: 'admin@example.com', pessoas: equipe.map(p => p.nome), tipos: ['Atestado médico', 'Declaração de comparecimento', 'Licença', 'Outro'],
    lista: [[0, 0, 1, 'Atestado médico'], [3, -2, 4, 'Licença'], [5, 3, 3, 'Declaração de comparecimento'], [1, -20, -19, 'Atestado médico']].map((a, i) => ({
      tp: i % 2 ? 'tard' : 'manh', id: 'a' + i, em: data(a[1]), nome: PROF[a[0]], de: data(a[1]), ate: data(a[2]), dias: a[2] - a[1] + 1, obs: '', temArq: false, nArq: 0, por: 'admin@example.com', tipo: a[3], noPdf: false, matricula: '0000' + (100 + a[0]), meu: false })) });

  R.getCalendario = () => ({ tipos: CAL_TIPOS, dias: CAL_SEED.map((r, i) => ({ lin: i + 2, data: r[0], tipo: r[1], desc: r[2] || '', turmas: '' })), podeEditar: true, agenda: '', sincronizado: '', turmas: [], turnos: {} });

  const grade = (cols, horas, valor) => { const g = {}; DIAS.forEach((d, i) => { g[d] = {}; horas.forEach((h, j) => { g[d][h] = {}; cols.forEach((c, k) => { g[d][h][c] = valor(i, j, k); }); }); }); return { dias: DIAS, horas: horas, cols: cols, g: g }; };
  const turno = (nome, horas, turmas) => ({ turno: nome, turmas: grade(turmas, horas, (i, j, k) => PROF[(i + j + k) % 8].split(' ')[0]),
    professores: grade(PROF.map(p => p.split(' ')[0].toUpperCase()), horas, (i, j, k) => turmas[(i + j + k) % turmas.length]) });
  R.getHorario = () => ({ dias: DIAS, turnos: [turno('MANHÃ', HORAS, ['601', '602', '701', '702', '801', '802', '901', '902']), turno('TARDE', HORAS_T, ['101', '102', '201', '202', '301', '302', '401', '402'])] });

  R.getReunioes = () => ({ podeMarcar: true, lista: [[1, 'Conselho de classe'], [3, 'Reunião com a família'], [6, 'Planejamento pedagógico']].map((r, i) => ({
    id: 'r' + i, data: data(r[0]), ini: '10:00', fim: '10:50', turno: 'Manhã', part: [PROF[i], PROF[i + 1]], assunto: r[1], local: 'Sala ' + (i + 1), obs: '', por: 'admin@example.com', em: data(0), aluno: '', podeCancelar: true })) });

  R.getMateriais = () => ({ operador: true, eu: 'admin@example.com', status: ['Pendente', 'Entregue', 'Cancelado'], pedidos: [], movs: [],
    itens: [['Folha A4', 'resma', 34, 10], ['Envelope', 'unidade', 120, 50], ['Grampo', 'caixa', 4, 5], ['Lápis', 'unidade', 210, 40], ['Pincel de quadro', 'unidade', 18, 20]].map((m, i) => ({ id: 'm' + i, item: m[0], un: m[1], qtd: m[2], min: m[3], ativo: true })) });

  R.getPatrimonio = () => ({ adm: true, situacoes: ['A conferir', 'Encontrado', 'Não encontrado', 'Furto', 'Manutenção'],
    lista: ['Projetor multimídia', 'Armário de aço', 'Computador', 'Impressora', 'Televisor 55 polegadas', 'Mesa de professor', 'Ventilador de parede', 'Bebedouro'].map((n, i) => ({
      id: 'p' + i, numero: '10' + (1000 + i), antigo: '', ref: '', descricao: n, marca: 'Marca Exemplo', resp: PROF[i % 8], unidade: 'Escola Exemplo', conserv: i % 3 ? 'Bom' : 'Regular',
      situacao: i % 4 ? 'Encontrado' : 'A conferir', sala: 'Sala ' + (1 + i % 5), qtd: 1 + i % 3, obs: '', confEm: '', confPor: '', em: '', por: '', com: '' })) });

  R.getAuditorio = () => ({ admin: true, eu: 'admin@example.com', hoje: new Date().toISOString().slice(0, 10), reservas: [] });
  R.getMensagensPadrao = () => [];
  R.getFotosIndice = () => [];
  R.getArquivoMorto = () => [];
  R.getManual = () => ({ md: DEMO_MANUAL });

  R.getIntegral = () => {
    const turmas = ['I1', 'I2', 'I3'].map((c, i) => ({ id: 't' + i, codigo: c, nome: 'Turma integral ' + (i + 1), turno: i < 2 ? 'MANHÃ' : 'TARDE', total: 0 }));
    const alunos = R.getDados().filter(a => a.int === 'SIM').map((a, i) => ({ num: a.num, codigo: a.inep, criterio: 'Vaga regular', entrada: a.dataMat, saida: '', social: '', nome: a.nome, turma: turmas[i % 3].codigo, turmaRegular: a.turma, ano: a.ano, turno: a.turno, situacao: 'ATIVO', idade: a.idade, sexo: a.sexo }));
    turmas.forEach(t => t.total = alunos.filter(a => a.turma === t.codigo).length);
    return { turmas: turmas, alunos: alunos, em: data(0), admin: true };
  };
})(window.DEMO_RESPOSTAS);
