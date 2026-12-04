import { propsFinderContentItem, propsGroup } from "../store/types";

const file = (label: string, icon: string): propsFinderContentItem => ({ label, icon });

const folder = (label: string, items: propsFinderContentItem[]): propsFinderContentItem => ({
  label,
  icon: "folder",
  items,
});

export function loadList(): propsGroup[] {
  const projeto2022 = folder("Project to 2022", [
    file("briefing.pdf", "plain"),
    file("cronograma", "text"),
    folder("Entregas", [
      file("entrega-01", "text"),
      file("entrega-02", "text"),
      folder("Anexos", [
        file("referencia.png", "png"),
        file("gravacao.mov", "quick"),
      ]),
    ]),
    folder("Design", [
      file("capa.png", "png"),
      file("paleta", "text"),
    ]),
  ]);

  return [
    {
      label: "Favorites",
      items: [
        {
          label: "Desktop",
          items: [
            file("Movie Happy Years", "quick"),
            file("Document New", "text"),
            file("Fotos de Verão", "png"),
            file("Marcio", "png"),
            folder("Projetos", [
              folder("Site Pessoal", [
                file("index.html", "plain"),
                file("styles.css", "text"),
                file("README", "text"),
              ]),
              folder("App Mobile", [
                folder("src", [
                  file("App.tsx", "text"),
                  file("store.ts", "text"),
                  file("types.ts", "text"),
                ]),
                folder("assets", [
                  file("icon.png", "png"),
                  file("splash.png", "png"),
                ]),
                file("package.json", "text"),
              ]),
              file("Notas do projeto", "text"),
            ]),
            folder("Capturas de Tela", [
              file("Tela inicial", "png"),
              file("Tela do Finder", "png"),
              file("Tela do Dock", "png"),
            ]),
          ],
        },
        {
          label: "Recents",
          selected: true,
          items: [
            file("Fotos de Verão", "png"),
            file("Receita de bolo da vovó julinha", "text"),
            file("Receita de bolo de morango", "text"),
            file("Receita de chocolate molhado", "text"),
            projeto2022,
            file("Receita de chocolate", "text"),
            file("Receita de chocolate IV", "text"),
            file("Viagem - julho.mov", "quick"),
          ],
        },
        {
          label: "Documents",
          items: [
            projeto2022,
            folder("Project to 2021", [
              file("relatorio-final", "text"),
              folder("Arquivo", [
                file("ata-reuniao", "text"),
                file("apresentacao.pdf", "plain"),
              ]),
            ]),
            folder("Project to 2023", [
              file("proposta", "text"),
              folder("Pesquisa", [
                file("entrevistas", "text"),
                file("numeros.png", "png"),
              ]),
            ]),
            folder("Trabalho", [
              folder("Clientes", [
                file("contrato-ana", "text"),
                file("contrato-lucas", "plain"),
              ]),
              folder("Reunioes", [
                file("pauta-marco", "text"),
                file("pauta-abril", "text"),
              ]),
              file("metas-do-ano", "text"),
            ]),
            folder("Pessoal", [
              folder("Receitas", [
                file("bolo da vovó julinha", "text"),
                file("bolo de morango", "text"),
                file("chocolate molhado", "text"),
              ]),
              folder("Viagens", [
                file("roteiro-lisboa", "text"),
                file("passagens.pdf", "plain"),
                file("foto-aeroporto", "png"),
              ]),
            ]),
            folder("Finanças", [
              file("extrato-janeiro", "text"),
              file("extrato-fevereiro", "text"),
              folder("Impostos", [
                file("informe-2023", "plain"),
                file("recibos", "text"),
              ]),
            ]),
          ],
        },
        {
          label: "Downloads",
          items: [
            file("instalador.dmg", "plain"),
            file("fotos-viagem.zip", "plain"),
            file("aula-01.mov", "quick"),
            folder("PDFs", [
              file("manual-do-curso", "plain"),
              file("artigo-react", "plain"),
              folder("Comprovantes", [
                file("pagamento-marco", "plain"),
                file("pagamento-abril", "plain"),
              ]),
            ]),
            folder("Imagens baixadas", [
              file("wallpaper", "png"),
              file("avatar", "png"),
            ]),
          ],
        },
        {
          label: "Pictures",
          items: [
            folder("Fotos de Verão", [
              file("praia-manha", "png"),
              file("praia-tarde", "png"),
              file("por-do-sol", "png"),
              folder("Editadas", [
                file("praia-manha-corte", "png"),
                file("por-do-sol-pb", "png"),
              ]),
            ]),
            folder("Familia", [
              file("aniversario", "png"),
              file("natal", "png"),
              file("video-bolo.mov", "quick"),
            ]),
            folder("Capturas", [
              file("erro-no-layout", "png"),
              file("dock-magnificado", "png"),
            ]),
          ],
        },
        {
          label: "Music",
          items: [
            folder("Playlists", [
              folder("Foco", [
                file("lofi-01", "plain"),
                file("lofi-02", "plain"),
              ]),
              folder("Viagem", [
                file("estrada", "plain"),
                file("cidade", "plain"),
              ]),
            ]),
            folder("Podcasts baixados", [
              file("episodio-12", "plain"),
              file("episodio-13", "plain"),
            ]),
            file("voz-memo.m4a", "plain"),
          ],
        },
      ],
    },
    {
      label: "iCloud",
      items: [
        {
          label: "iCloud Drive",
          items: [
            folder("Documents", [
              file("notas-compartilhadas", "text"),
              folder("Equipe", [
                file("briefing-conjunto", "text"),
                file("capa-compartilhada", "png"),
              ]),
            ]),
            folder("Desktop", [
              file("rascunho", "text"),
              file("print-icloud", "png"),
            ]),
            file("lembrete.icloud", "plain"),
          ],
        },
        {
          label: "Documents",
          items: [
            file("Contrato", "text"),
            folder("Assinados", [
              file("contrato-2024", "plain"),
              file("aditivo", "text"),
            ]),
            file("lista-de-compras", "text"),
          ],
        },
      ],
    },
    {
      label: "Tags",
      items: [
        {
          label: "Red",
          color: "red",
          items: [
            file("Urgente", "text"),
            file("Bug crítico", "text"),
          ],
        },
        {
          label: "Orange",
          color: "orange",
          items: [
            file("Revisar hoje", "text"),
            file("chamado-142", "plain"),
          ],
        },
        {
          label: "Yellow",
          color: "yellow",
          items: [
            file("Ideia de layout", "text"),
            file("esboco.png", "png"),
          ],
        },
        {
          label: "Green",
          color: "green",
          items: [
            file("Concluído", "text"),
            folder("Publicados", [
              file("post-marco", "text"),
              file("post-abril", "text"),
            ]),
          ],
        },
        {
          label: "Blue",
          color: "blue",
          items: [
            file("Referência", "text"),
            file("link-util", "plain"),
          ],
        },
        {
          label: "Purple",
          color: "purple",
          items: [
            file("Pessoal", "text"),
            file("diario", "text"),
          ],
        },
        {
          label: "Gray",
          color: "gray",
          items: [
            file("Arquivado", "plain"),
            folder("Antigos", [
              file("rascunho-2019", "text"),
              file("backup.zip", "plain"),
            ]),
          ],
        },
      ],
    },
  ];
}
