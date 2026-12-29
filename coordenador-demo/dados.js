/* Dados inventados para a demonstração, gerados aqui mesmo: nada vem de planilha real.
   O sorteio usa semente fixa, então os números são iguais em toda visita. */
const D = (() => {
  let s = 2023;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const int = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const um = l => l[int(0, l.length - 1)];
  const dd = (n, c = 2) => String(n).padStart(c, '0');
  const dia = (base, dias) => new Date(Date.parse(base + 'T12:00:00Z') + dias * 864e5).toISOString().slice(0, 10);

  const disciplinas = ['Arquitetura', 'Civil', 'Elétrica', 'Geotecnia', 'Mecânica', 'Planejamento', 'Tubulação'];
  const tipos = ['Desenho', 'Lista de materiais', 'Memorial descritivo', 'Memória de cálculo', 'Relatório'];
  const equipe = Array.from({ length: 28 }, (_, i) => ['Colaborador ' + dd(i + 1), disciplinas[i % disciplinas.length]]);
  // unidades repetidas aparecem mais, para a carteira ficar concentrada em algumas
  const unidades = [7, 7, 7, 7, 7, 2, 2, 2, 6, 6, 8, 8, 10, 1, 3, 11].map(n => 'Unidade ' + dd(n));
  const projetos = [], horas = [], ld = [], viagens = [];

  for (let i = 1; i <= 60; i++) {
    const cc = 'CC' + dd(i, 4);
    const unidade = um(unidades);
    const cliente = 'Cliente ' + 'ABCDEF'[Number(unidade.slice(-2)) % 6];
    const inicio = dia('2021-09-01', int(0, 540)), duracao = int(150, 420);
    const [status, grupo] = i === 1 || rnd() < .62 ? ['Em andamento', 'ATIVOS']
      : um([['Concluído', 'ENCERRADOS'], ['Concluído', 'ENCERRADOS'], ['Cancelado', 'ENCERRADOS'], ['Em proposta', 'PROPOSTAS']]);
    projetos.push([cc, cliente, status, grupo, unidade, 'Coordenador ' + dd(int(1, 5)), 'Planejador ' + dd(int(1, 4)), inicio, dia(inicio, duracao)]);
    if (grupo === 'PROPOSTAS') continue;

    const avanco = grupo === 'ENCERRADOS' ? 1 : .45 + rnd() * .4;
    const qtd = int(10, 18);
    for (let d = 1; d <= qtd; d++) {
      const disciplina = um(disciplinas), tipo = um(tipos), doc = `${cc}-${disciplina.slice(0, 3).toUpperCase()}-${dd(d, 3)}`;
      const a1 = int(2, 16) / 4, posicao = d / qtd;
      const dataBL = dia(inicio, Math.round(duracao * posicao * .9)), feito = posicao <= avanco;
      const dataReal = feito ? dia(dataBL, int(-5, 35)) : '';
      const situacao = feito ? (rnd() < .8 ? 'Emitido' : 'Em aprovação') : um(['Em elaboração', 'Em elaboração', 'Reservado', 'Retirado']);
      ld.push([cc, disciplina, doc, situacao, dataBL, a1, dataReal, feito ? a1 : 0, feito ? 0 : a1, feito ? '' : dia(dataBL, int(15, 60))]);
      if (!feito) continue;
      const donos = equipe.filter(e => e[1] === disciplina);
      for (let h = int(2, 4); h > 0; h--) horas.push([dia(dataReal, -int(1, 20)), cc, disciplina, um(donos)[0], doc, tipo, int(4, 34) * 15]);
    }
  }

  const motivos = ['Levantamento de campo', 'Reunião com o cliente', 'Visita técnica', 'Acompanhamento de obra'];
  for (let v = 1; v <= 45; v++) {
    const p = um(projetos), saida = dia('2022-01-10', int(0, 700)), volta = dia(saida, int(1, 6)), motivo = um(motivos);
    const primeiro = int(0, equipe.length - 1);
    for (let k = int(1, 3); k > 0; k--) {
      const [nome, disciplina] = equipe[(primeiro + k) % equipe.length];
      viagens.push(['V' + dd(v, 3), 'Contrato ' + dd('ABCDEF'.indexOf(p[1].slice(-1)) + 1), p[1], motivo, saida, volta, um(['Sim', 'Não']), nome, disciplina, p[4], int(35000, 290000) / 100]);
    }
  }
  return { projetos, horas, ld, viagens };
})();
