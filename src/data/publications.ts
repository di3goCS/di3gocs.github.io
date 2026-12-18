export type Publication = {
  title: string;
  venue: string;
  year: string;
  url?: string;
};

export const publications: Publication[] = [
  {
    title: "A Remote CS0 Workshop Based on Peer Learning: Motivation, Engagement and Self-Regulation of Novice Programmers",
    venue: "IEEE EDUCON",
    year: "2021",
    url: "https://www.researchgate.net/publication/351274140_A_Remote_CS0_Workshop_Based_on_Peer_Learning_Motivation_Engagement_and_Self-Regulation_of_Novice_Programmers",
  },
  {
    title: "Estudantes Ensinando Computação para a Comunidade: Uma Experiência através do TISP",
    venue: "EDUCOMP",
    year: "2021",
    url: "https://sol.sbc.org.br/index.php/educomp/article/view/14482",
  },
  {
    title: "Da sala à tela: Para o afastamento social, virtualização do Curso de Inclusão Digital",
    venue: "COBENGE",
    year: "2020",
    url: "http://www.abenge.org.br/sis_submetidos.php?acao=abrir&evento=COBENGE20&codigo=COBENGE20_00164_00003181.pdf",
  },
  {
    title: "E se nossa oficina não der certo?",
    venue: "Ctrl+e",
    year: "2020",
    url: "https://sol.sbc.org.br/index.php/ctrle/article/view/11392",
  },
];
