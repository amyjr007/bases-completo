/* AS LEGENDAS DAS NARRAÇÕES — cada uma: [início, fim, texto], em segundos do áudio.
   Chave = nome do arquivo em audios/, sem o .mp3. Feitas a partir das transcrições
   (alinhamento do ElevenLabs nos áudios _v2; Whisper nos outros). Pode corrigir o texto à mão. */
var LEGENDAS = {
  "dialogo1.4C_v2": [
    [0.0, 2.08, "Olha aí, ficou rosa!"],
    [2.08, 5.88, "É a fenolftaleína avisando que a solução é básica."],
    [6.16, 7.84, "Ah, lembrei de uma coisa!"],
    [7.84, 11.88, "Sabe aquela pegadinha do líquido vermelho que a pessoa joga na roupa da outra?"],
    [11.88, 15.32, "A vítima fica desesperada, achando que a roupa já era."],
    [15.32, 17.96, "Só que, pouco tempo depois…"],
    [17.96, 20.44, "a mancha some sozinha!"],
    [20.55, 22.68, "É o famoso \"sangue do diabo\"."],
    [22.68, 25.72, "E não tem nada de mágica, é química!"],
    [25.82, 30.04, "Esse líquido é uma mistura de água, amônia e fenolftaleína."],
    [30.04, 35.84, "A amônia deixa a solução básica, e aí a fenolftaleína fica rosa, bem forte."],
    [35.84, 38.44, "Só que a amônia, lembra, é um gás."],
    [38.44, 42.84, "Aos poucos, ela evapora do tecido, o meio deixa de ser básico,"],
    [42.84, 45.64, "e a fenolftaleína volta a ficar incolor."],
    [45.64, 46.95, "Adeus, mancha!"],
    [46.95, 50.51, "Mas ó: a amônia irrita os olhos e a pele,"],
    [50.51, 54.03, "então não tente fazer essa pegadinha por aí, tá?"]
  ],
  "dialogo1.5C2_v2": [
    [0.0, 5.8, "E, pra fechar, o nosso quarto exemplo: a amônia, NH₃."],
    [5.92, 8.24, "Lembra que eu falei que ela é a exceção?"],
    [8.24, 13.12, "Então. As outras três bases já tinham o OH⁻ na fórmula,"],
    [13.12, 15.36, "e a água só separava os íons."],
    [15.36, 17.68, "Mas a amônia não tem OH."],
    [17.68, 19.72, "Então, de onde ele vem?"],
    [19.82, 24.48, "Da água! Por isso, aqui a água não fica em cima da seta."],
    [24.48, 26.56, "Ela participa da reação!"],
    [26.56, 29.96, "Então a gente escreve assim: NH₃…"],
    [29.96, 35.2, "mais… H₂O… A água passa um H⁺ pra amônia."],
    [35.2, 38.24, "O NH₃ ganha esse H⁺ e vira…"],
    [38.24, 41.35, "NH₄⁺, o cátion amônio!"],
    [41.35, 44.0, "E a água, que perdeu o H⁺, vira…"],
    [44.0, 49.28, "OH⁻! Olha as cargas: uma positiva aqui, uma negativa aqui."],
    [49.28, 51.38, "Soma zero, tá certinho!"],
    [51.38, 54.18, "E repare numa coisa: antes da reação,"],
    [54.18, 58.1, "não tinha íon nenhum, já que o NH₃ é molecular."],
    [58.1, 61.42, "Os íons se formaram por causa da reação com a água,"],
    [61.42, 64.02, "igualzinho ao que acontece com os ácidos."],
    [64.02, 69.5, "Por isso, o nome aqui não é dissociação iônica, é ionização!"],
    [69.86, 74.02, "Resumindo: as bases normalmente são compostos iônicos."],
    [74.02, 77.74, "Quando são dissolvidas na água, elas sofrem dissociação,"],
    [77.74, 82.14, "ou seja, a separação de íons que já existem no composto."],
    [82.25, 85.9, "A exceção famosa é a amônia, NH₃."],
    [85.9, 88.74, "Ela é formada por moléculas, não por íons."],
    [88.74, 91.9, "Os íons só aparecem quando ela reage com a água."],
    [91.9, 94.38, "Daí o nome: ionização."],
    [94.56, 96.54, "Deu pra pegar a diferença?"]
  ],
  "dialogo1.3B6A": [
    [1.9, 5.54, "Quando a amônia, NH₃, é misturada na água,"],
    [5.54, 9.14, "ela captura um H⁺ de uma molécula de água."],
    [9.14, 14.49, "Com isso, ela vira o cátion NH₄⁺, chamado de amônio."],
    [14.49, 19.5, "E o que sobra da água é justamente o ânion OH⁻, aqui."],
    [19.52, 22.62, "É por isso que, mesmo sem ter OH na fórmula,"],
    [22.62, 27.62, "a amônia é uma base: o OH⁻ não vem dela, vem da água!"],
    [27.62, 28.78, "Sacou?"]
  ],
  "dialogo1.3B7_v3": [
    [0.0, 3.12, "Tudo bem. Só pra fechar sobre a amônia,"],
    [3.12, 8.92, "essa solução em água é o famoso amoníaco, usado em vários produtos de limpeza."],
    [8.92, 11.52, "Por isso eles têm aquele cheiro forte!"],
    [11.52, 15.16, "E a amônia também é muito usada pra fabricar fertilizantes,"],
    [15.16, 17.24, "que ajudam as plantas a crescer."],
    [17.24, 18.52, "Legal, né?!"]
  ],
  "dialogo1.3B6_v2": [
    [0.0, 2.96, "Bom, mas agora você pode se perguntar:"],
    [2.96, 8.12, "como é que a amônia produz OH⁻ se nem tem OH na fórmula dela?"],
    [8.59, 13.2, "Então. A explicação química de como isso acontece é bem interessante."],
    [13.2, 14.68, "Você quer saber?"]
  ],
  "dialogo1.3B5": [
    [0.0, 2.84, "Olha que legal o que aparece na solução!"],
    [2.96, 6.48, "Na água, a amônia produz o ânion OH⁻."],
    [6.48, 8.48, "Pouquinho, mas produz!"],
    [8.48, 12.12, "Por isso, pela definição de Arrhenius, ela é uma base."],
    [12.12, 13.24, "Sacou?"]
  ],
  "dialogo1.3B4_v2": [
    [0.0, 3.84, "Só um detalhe: quando pura, a amônia é um gás."],
    [3.84, 7.68, "Mas, aqui, a gente vai usar uma solução aquosa dela,"],
    [7.68, 10.68, "ou seja, amônia dissolvida em água."],
    [10.94, 13.84, "Tá, agora desça a pipeta até a amônia,"],
    [13.84, 18.48, "toque na ponta pra encher e despeje na água, apertando a ponta de novo."],
    [18.48, 19.64, "Vai lá!"]
  ],
  "dialogo1.3B3": [
    [0.0, 5.4, "Tá, antes de seguir, deixa eu te mostrar só mais um exemplo prático: a amônia."],
    [5.76, 8.08, "Lembra lá do começo do app, quando a gente falou"],
    [8.08, 12.08, "que dá pra reconhecer as bases pelo grupo OH na fórmula?"],
    [12.08, 16.55, "Então… a amônia é a exceção mais famosa dessa regra."],
    [16.55, 19.96, "Ela não tem OH na fórmula, mas é uma base."],
    [19.96, 22.44, "E agora você vai entender por quê."]
  ],
  "quiz5-fim-va": [
    [0.0, 2.8, "Muito bem, você chegou até o fim!"],
    [2.8, 7.64, "Mas ó, a nomenclatura das bases de NOX variável ainda pode melhorar."],
    [7.64, 11.88, "Que tal voltar no sumário e revisar a tabela do NOX e os exemplos?"],
    [11.88, 15.72, "Depois, refaz o quiz pra ver como você evoluiu!"]
  ],
  "quiz5-fim-fx": [
    [0.0, 2.8, "Muito bem, você chegou até o fim!"],
    [2.8, 7.4, "Mas ó, a nomenclatura das bases de NOX fixo ainda pode melhorar."],
    [7.4, 10.16, "Que tal voltar no sumário e revisar essa parte?"],
    [10.16, 13.88, "Depois, refaz o quiz pra ver como você evoluiu!"]
  ],
  "quiz4-1Ei_v2": [
    [0.0, 6.52, "Não, calma. As da família 2A são pouco solúveis, menos o berílio e o magnésio."],
    [6.52, 8.92, "O resto é praticamente insolúvel."],
    [8.92, 10.44, "Tenta de novo."]
  ],
  "quiz4-1Es": [
    [0.0, 5.68, "Pera. Lembra que as bases da família 1A e o hidróxido de amônio são solúveis."],
    [5.68, 7.24, "Tenta de novo."]
  ],
  "dica1.7-nh": [
    [0.0, 6.96, "Opa! Lembra da amônia: ela não tem OH na fórmula, mas, na água, libera um OH⁻."],
    [6.96, 8.44, "Tenta de novo!"]
  ],
  "dialogo1.6S": [
    [0.0, 5.32, "Não, calma aí. As bases da família 2A são pouco solúveis, lembra?"],
    [5.32, 7.96, "Menos o berílio e o magnésio."]
  ],
  "dialogo1.9T0_v2": [
    [0.0, 4.84, "Certo, antes de seguirmos, vamos revisar a tabela de NOX dos metais."],
    [4.84, 7.96, "Ela é a base pra nossa nomenclatura."],
    [8.0, 10.08, "Vou colocar aqui duas bolinhas que você"],
    [10.08, 13.88, "vai poder mudar a carga arrastando elas, assim:"]
  ],
  "dialogo1.9T1": [
    [0.0, 5.8, "Tá, lá vai a primeira: Quais são os dois NOX possíveis do ferro?"]
  ],
  "dialogo1.9T1W_v2": [
    [0.0, 5.2, "Quase! O ferro pode ter NOX +2 ou +3."],
    [5.2, 6.68, "Tenta de novo!"]
  ],
  "dialogo1.9T2_v2": [
    [0.0, 5.56, "Agora mova a bolinha até o NOX do ferro que leva a terminação OSO."]
  ],
  "dialogo1.9T2W_v2": [
    [0.0, 3.92, "Calma: a terminação OSO é do menor NOX."],
    [3.92, 6.0, "Pro ferro, é o +2."],
    [6.0, 7.56, "Tenta de novo!"]
  ],
  "dialogo1.9T3": [
    [0.0, 5.08, "Agora o cobre: quais são os dois NOX possíveis dele?"]
  ],
  "dialogo1.9T3W_v2": [
    [0.0, 4.68, "Pensa bem: os NOX do cobre são +1 e +2."],
    [4.68, 6.28, "Tenta de novo!"]
  ],
  "dialogo1.9T3R_v2": [
    [0.0, 7.8, "Isso, +1 e +2. Então, quando o cobre tá com +1, a terminação do nome vai ser…"]
  ],
  "dialogo1.9T3RW_v2": [
    [0.0, 5.92, "Não… o +1 é o menor NOX do cobre, então a terminação é OSO."],
    [5.92, 7.4, "Tenta de novo!"]
  ],
  "dialogo1.9T4_v2": [
    [0.0, 5.48, "Agora arraste a bolinha pro NOX do estanho que leva a terminação ICO."]
  ],
  "dialogo1.9T4W_v2": [
    [0.0, 4.04, "Calma: o estanho pode ter +2 ou +4."],
    [4.04, 7.6, "A terminação ICO é do maior, o +4."],
    [7.6, 9.08, "Tenta de novo!"]
  ],
  "dialogo1.9T4R_v2": [
    [0.0, 4.08, "Certo! E, lembrando que o estanho usa o nome em latim,"],
    [4.08, 7.96, "stannum, o nome da base fica hidróxido…"]
  ],
  "dialogo1.9T4RW_v2": [
    [0.0, 6.84, "Não… com o nome em latim, stannum, e a terminação ICO, fica estânico."],
    [6.84, 8.36, "Tenta de novo!"]
  ],
  "dialogo1.9T5_v2": [
    [0.0, 5.32, "Agora, o chumbo. Arraste a bolinha até o maior NOX dele."]
  ],
  "dialogo1.9T5W_v2": [
    [0.0, 3.88, "Lembra: o chumbo pode ter +2 ou +4."],
    [3.88, 7.4, "O maior é o +4. Tenta de novo!"]
  ],
  "dialogo1.9T5R_v2": [
    [0.0, 7.24, "Isso! E, com o nome em latim, plumbum, a base com esse NOX se chama hidróxido…"]
  ],
  "dialogo1.9T5RW_v2": [
    [0.0, 6.24, "Não… com o nome em latim, plumbum, e a terminação ICO, fica plúmbico."],
    [6.24, 7.8, "Tenta de novo!"]
  ],
  "dialogo1.9T6_v2": [
    [0.0, 5.48, "Perfeito. Pra fechar, coloque as duas bolinhas nos dois NOX do ouro."]
  ],
  "dialogo1.9T6W_v2": [
    [0.0, 3.76, "Lembra: o ouro pode ter +1 ou +3."],
    [3.76, 5.24, "Tenta de novo!"]
  ],
  "dialogo1.9T7_v2": [
    [0.0, 4.64, "Muito bem! Agora você está mais preparado pra dar nome às bases."],
    [4.64, 7.24, "Vamos treinar com mais exemplos."]
  ],
  "quiz5-fim-ot_v2": [
    [0.0, 3.2, "Parabéns! Você mandou muito bem no quiz"],
    [3.2, 6.04, "e já tá dando nome às bases como um profissional!"],
    [6.04, 7.72, "Tá craque, hein?!"]
  ],
  "quiz5-fim-nx_v2": [
    [0.0, 2.72, "Muito bem, você chegou até o fim!"],
    [2.72, 6.88, "Mas ó, o cálculo do NOX do metal ainda pode melhorar."],
    [6.88, 12.08, "Que tal voltar no sumário e revisar o exemplo do Fe(OH)₂ e o atalho do NOX?"],
    [12.08, 15.96, "Depois, refaz o quiz pra ver como você evoluiu!"]
  ],
  "dialogo3F_v2": [
    [0.0, 5.27, "Pra fechar, vamos fazer mais um exemplo: o Pb(OH)₂."],
    [5.72, 8.16, "Vamos usar o atalho do NOX de novo."],
    [8.16, 13.24, "Aqui tem 2 OH. Então, o NOX do chumbo é +2."],
    [13.24, 16.84, "Pronto! Agora, vamos pro nome."]
  ],
  "dialogo3G_v2": [
    [0.0, 2.6, "O NOX do chumbo é +2."],
    [2.6, 9.72, "Lembrando que o chumbo pode ser +2 ou +4, esse é o menor ou o maior NOX dele?"]
  ],
  "dialogo3GR_v2": [
    [0.0, 4.36, "Isso! Se é o menor, a terminação é OSO."]
  ],
  "dialogo3GW_v2": [
    [0.0, 5.08, "Calma, vamos lembrar: o chumbo pode ser +2 ou +4."],
    [5.08, 10.84, "O +2 é o menor. E, se é o menor, a terminação é OSO, não é?"]
  ],
  "dialogo3H_v2": [
    [0.0, 3.0, "E qual o nome do chumbo em latim?"]
  ],
  "dialogo3HR_v2": [
    [0.0, 4.2, "Perfeito! Plumbum, que é de onde vem o símbolo Pb."],
    [4.45, 10.76, "Prooonto… Já temos tudo pra dar nome à base: o nome em latim e a terminação OSO!"],
    [10.93, 13.36, "Então o nome dela é hidróxido…"],
    [13.36, 16.72, "plumb… oso… Hidróxido plumboso!"],
    [16.72, 18.88, "Ou hidróxido de chumbo II!"],
    [18.88, 20.12, "Tá aí!"]
  ],
  "dialogo3HW_v2": [
    [0.0, 4.16, "Não, pensa bem: o chumbo, em latim, é plumbum."],
    [4.16, 6.84, "Por isso o símbolo dele é Pb!"],
    [7.12, 13.4, "Muito bem… Já temos tudo pra dar nome à base: o nome em latim e a terminação OSO!"],
    [13.57, 16.08, "Então o nome dela é hidróxido…"],
    [16.08, 19.6, "plumb… oso… Hidróxido plumboso!"],
    [19.6, 21.76, "Ou hidróxido de chumbo II!"],
    [21.76, 23.0, "Tá aí!"]
  ],
  "dialogo3C": [
    [0.0, 1.76, "Vamo fazer mais um exemplo?"],
    [1.76, 4.88, "Que tal o Sn(OH)₄ aqui?"],
    [4.88, 8.28, "A gente pode usar o atalho do NOX pra ser mais rápido."],
    [8.31, 11.04, "Vamo lá! Aqui tem 4 OH."],
    [11.04, 14.16, "Então, o NOX do estanho é +4."],
    [14.16, 17.56, "Pronto! Agora, vamos pro nome."]
  ],
  "dialogo3D_v2": [
    [0.0, 2.6, "O NOX do estanho é +4."],
    [2.6, 9.56, "Lembrando que o estanho pode ser +2 ou +4, esse é o menor ou o maior NOX dele?"]
  ],
  "dialogo3DR_v2": [
    [0.0, 5.32, "Isso! Se é o maior, lembre-se: a terminação é ICO."]
  ],
  "dialogo3DW_v2": [
    [0.0, 5.16, "Calma, vamos lembrar: o estanho pode ser +2 ou +4."],
    [5.16, 11.0, "O +4 é o maior. E, se é o maior, a terminação é ICO, não é?"]
  ],
  "dialogo3E_v2": [
    [0.0, 3.0, "E qual o nome do estanho em latim?"]
  ],
  "dialogo3ER_v2": [
    [0.0, 2.36, "Perfeito! Stannum!"],
    [2.59, 8.79, "Prooonto… Já temos tudo pra dar nome à base: o nome em latim e a terminação ICO!"],
    [8.92, 11.76, "Então o nome dela é hidróxido…"],
    [11.76, 15.16, "estân… ico… Hidróxido estânico!"],
    [15.16, 17.24, "Ou hidróxido de estanho IV!"],
    [17.24, 18.44, "Tá aí!"]
  ],
  "dialogo3EW_v2": [
    [0.0, 4.4, "Não, pensa bem: o estanho, em latim, é stannum."],
    [4.4, 8.07, "É de onde vem o símbolo dele, o Sn, lembra?"],
    [8.07, 14.37, "Muito bem… Já temos tudo pra dar nome à base: o nome em latim e a terminação ICO!"],
    [14.37, 17.0, "Então o nome dela é hidróxido…"],
    [17.0, 20.32, "estân… ico… Hidróxido estânico!"],
    [20.32, 22.52, "Ou hidróxido de estanho IV!"],
    [22.52, 23.72, "Tá aí!"]
  ],
  "dialogo4": [
    [0.0, 3.52, "Certo, amigos. Pra encerrar o app, falta só eu te lembrar"],
    [3.52, 8.0, "quais metais têm um NOX só, ou seja, um NOX fixo."],
    [8.0, 13.24, "Quando eles aparecerem, nem precisa calcular nada: é só usar a regra simples,"],
    [13.24, 20.4, "hidróxido de mais o nome do metal, sem algarismo romano e sem terminação OSO ou ICO."],
    [20.4, 25.8, "São eles: Os metais da família 1A, com NOX +1."],
    [26.06, 29.56, "Os da família 2A, com NOX +2."],
    [29.75, 32.2, "O alumínio, com +3."],
    [32.32, 36.92, "O zinco, com +2. E a prata, com +1."]
  ],
  "dialogo4.1_v2": [
    [0.0, 5.12, "Então, galera… chegamos ao fim do nosso aplicativo sobre bases inorgânicas!"],
    [5.12, 7.98, "Espero muito que você tenha gostado."],
    [7.98, 12.48, "Faça o último quiz aí pra ver o que você aprendeu sobre a nomenclatura das bases,"],
    [12.48, 16.32, "e a gente se vê na próxima aula audiovisual interativa."],
    [16.32, 17.64, "Valeu!"]
  ],
  "quiz5-6_v2": [
    [0.0, 4.12, "Aproveitando que você calculou o NOX do metal em algumas bases,"],
    [4.12, 5.84, "vamos dar nome a elas?"],
    [5.84, 9.64, "Vou deixar o NOX que você já calculou pra te ajudar."],
    [10.47, 12.12, "Lá vai a primeira."]
  ],
  "quiz5-4E_v2": [
    [0.0, 3.04, "Calma, olha a tabela aí embaixo da pergunta."],
    [3.04, 7.04, "Se o metal tá com o menor NOX, a terminação é OSO."],
    [7.04, 9.28, "Se tá com o maior, é ICO."],
    [9.28, 13.6, "E lembra dos nomes em latim: cuprum, stannum, plumbum."],
    [13.6, 15.16, "Tenta de novo."]
  ],
  "quiz5-1E_v2": [
    [0.0, 3.96, "Quase! Lembra da regra das bases de NOX fixo:"],
    [3.96, 8.64, "hidróxido, mais de, mais o nome do metal."],
    [8.64, 10.2, "Tenta de novo."]
  ],
  "quiz5-2E_v2": [
    [0.0, 4.76, "Pera. Confere o símbolo do metal e quantos OH ele precisa:"],
    [4.76, 8.08, "o NOX do metal é igual ao número de OH."],
    [8.08, 9.64, "Tenta de novo."]
  ],
  "quiz5-3E_v2": [
    [0.0, 6.0, "Calma. Usa o atalho: o NOX do metal é igual ao número de OH da fórmula."],
    [6.0, 7.48, "Tenta de novo."]
  ],
  "quiz4-1": [
    [0.0, 4.08, "Vamo pra questão 1: Organize as bases das prateleiras"],
    [4.08, 7.24, "abaixo de acordo com a solubilidade em água:"],
    [7.24, 11.96, "solúveis, pouco solúveis e praticamente insolúveis."]
  ],
  "dialogo1.7B": [
    [0.0, 2.64, "Muito bem, vamos ver se você entendeu."],
    [2.64, 6.28, "Questão 1: essa base aqui é…"]
  ],
  "dialogo1.6A": [
    [0.0, 1.84, "Vamos ver se você entendeu."],
    [1.84, 5.48, "Questão 1: essa base aqui é…"]
  ],
  "quizg-4_v4": [
    [0, 1.2, "E, pra fechar…"],
    [1.97, 4.56, "Questão 4. Clique nos sais."]
  ],
  "quizg-3_v4": [
    [0, 1.52, "Boa! Agora…"],
    [2.44, 5.28, "Questão 3. Clique nos óxidos."]
  ],
  "quizg-2_v4": [
    [0, 1.6, "Certo, agora…"],
    [2.43, 4.88, "Questão 2. Clique nas bases."]
  ],
  "quizg-1_v4": [
    [0, 4.16, "Certo, vamo praticar essas regrinhas básicas pra gente ficar craque."],
    [5.22, 9.04, "Questão 1. Qual desses frascos tem um ácido?"]
  ],
  "quiz5-5": [
    [0.0, 5.12, "Questão 3: vamos trabalhar com as bases de NOX variável agora."],
    [5.12, 8.28, "Qual o NOX do metal das bases a seguir?"]
  ],
  "quiz5-2": [
    [0.0, 5.04, "Questão 2: agora vou te dar o nome e você marca a fórmula da base."],
    [5.04, 8.44, "A primeira é hidróxido de magnésio."]
  ],
  "quiz5-1": [
    [0.0, 4.2, "Questão 1: qual o nome das bases a seguir?"]
  ],
  "quiz4-5": [
    [0.0, 3.44, "Questão 5: o professor Amauri Júnior testou"],
    [3.44, 6.96, "a condutibilidade elétrica de três bases diferentes,"],
    [6.96, 10.64, "na mesma concentração, e montou a imagem a seguir."],
    [10.64, 16.6, "Considerando seu conhecimento sobre força das bases, qual delas é a base fraca?"]
  ],
  "quiz4-4": [
    [0.0, 3.52, "Questão 4: analisando os béqueres a seguir,"],
    [3.52, 6.8, "com três bases diferentes na mesma concentração,"],
    [6.8, 11.48, "você vai tocar neles, organizando em ordem crescente de força."]
  ],
  "quiz4-3": [
    [0.0, 5.08, "Questão 3: considerando o que você aprendeu sobre a força das bases,"],
    [5.08, 8.12, "essa grandeza está relacionada a…"]
  ],
  "quiz4-2": [
    [0.0, 5.76, "Questão 2: agora você vai organizar as bases quanto ao número de hidróxidos."],
    [5.76, 7.68, "As categorias são essas."],
    [7.68, 13.0, "Agora é sua vez. Arraste uma por uma para o quadro corretamente."]
  ],
  "quiz3": [
    [0.0, 4.24, "Questão 4: observando a fórmula do hidróxido de potássio,"],
    [4.24, 9.88, "KOH, qual alternativa contém os íons que essa base produz em solução?"]
  ],
  "quiz2": [
    [0.0, 4.36, "Questão 3: usando o papel de tornassol vermelho aí embaixo,"],
    [4.36, 8.28, "diga qual substância contém uma base de Arrhenius."]
  ],
  "quiz1": [
    [0.0, 3.92, "Questão 1: observe os frascos a seguir e marque"],
    [3.92, 7.08, "aquele que contém uma base de Arrhenius."]
  ],
  "dicaQ5b": [
    [0.0, 6.44, "O Ba(OH)₂ tem dois grupos OH, e cada um sai como OH⁻."],
    [6.44, 9.64, "Então, quantos OH⁻ se formam?"]
  ],
  "quiz2_extra": [
    [0.0, 3.44, "Questão 2: use a espátula aí pra pegar um pouco"],
    [3.44, 7.12, "de cada substância e misture na água à esquerda."],
    [7.12, 10.52, "Veja na lupa mágica os íons que elas produzem e marque"],
    [10.52, 14.04, "a alternativa que contém uma substância básica."]
  ],
  "dicaQ5e": [
    [0.0, 7.56, "Faça o caminho de volta: um Pb⁴⁺ e quatro OH⁻ formam uma base só."],
    [7.56, 11.32, "Quantos grupos OH ela precisa ter na fórmula?"]
  ],
  "dicaQ5d": [
    [0.0, 5.84, "Faça o caminho de volta: junte o Mg²⁺ com os dois OH⁻."],
    [5.84, 11.0, "A fórmula da base tem o magnésio e dois grupos OH, sem carga."]
  ],
  "dicaQ5c": [
    [0.0, 3.84, "Os três OH⁻ levaram três cargas negativas."],
    [3.84, 9.56, "Então, o metal que sobra, o ferro, fica com três cargas positivas."]
  ],
  "dicaQ5a_v2": [
    [0.0, 4.52, "O hidróxido sai da base sempre como um ânion de carga −1."],
    [4.52, 7.8, "E o LiOH só tem um OH."]
  ],
  "dicaQ2": [
    [0.0, 3.92, "Pegue cada substância com a espátula e coloque na água."],
    [3.92, 11.0, "Observe os íons que aparecem: a base de Arrhenius é a que libera ânions OH⁻ na água."]
  ],
  "quizg-1b_v3": [
    [0, 2.24, "Quais desses frascos têm ácidos?"]
  ],
  "dicag-falta_v3": [
    [0.0, 3.68, "Tá quase! Ainda falta marcar algum. Olha de novo."]
  ],
  "dicag-sa3_v3": [
    [0.0, 1.2, "Calma aí…"],
    [1.2, 6.8, "Lembra que, pra achar os sais, é só eliminar os ácidos, as bases e os óxidos."]
  ],
  "dicag-sa2_v3": [
    [0.0, 6.8, "Péra, pros sais, a gente usa a regra de exclusão: não é ácido, não é base e não é óxido."],
    [6.8, 7.6, "Olha de novo."]
  ],
  "dicag-sa1_v3": [
    [0.0, 7.04, "Não, calma. Os sais não começam com H, não terminam em OH e não são óxidos, lembra?"]
  ],
  "dicag-ox3_v3": [
    [0.0, 4.56, "Calma aí… Lembra que os óxidos só têm dois elementos."],
    [4.56, 6.64, "Conta de novo os elementos da fórmula."]
  ],
  "dicag-ox2_v3": [
    [0.0, 6.16, "Péra, nos óxidos, um dos dois elementos é o oxigênio, do lado direito da fórmula."],
    [6.16, 6.96, "Olha de novo."]
  ],
  "dicag-ox1_v3": [
    [0.0, 6.16, "Não, calma. Os óxidos têm só dois elementos, com o oxigênio do lado direito, lembra?"]
  ],
  "dicag-nh3_v3": [
    [0.0, 7.6, "Tá quase! Lembra da exceção: a amônia, NH₃, é uma base, mesmo sem ter OH na fórmula."]
  ],
  "dicag-nh2_v3": [
    [0.0, 8.48, "Péra, as bases terminam com OH, mas tem uma exceção: a amônia, NH₃, que também é base."],
    [8.48, 9.28, "Olha de novo."]
  ],
  "dicag-nh1_v3": [
    [0.0, 4.68, "Não, calma. As bases terminam com OH na fórmula, lembra?"],
    [4.68, 10.24, "E a amônia, NH₃, é a exceção: ela é base, mesmo sem ter OH."]
  ],
  "dicag-ba3_v3": [
    [0.0, 5.04, "Calma aí… Lembra que o OH fica no final da fórmula das bases."]
  ],
  "dicag-ba2_v3": [
    [0.0, 4.88, "Péra, as bases têm o OH do lado direito da fórmula. Olha de novo."]
  ],
  "dicag-ba1_v3": [
    [0.0, 4.72, "Não, calma. As bases terminam com OH na fórmula, lembra?"]
  ],
  "dicag-agua_v3": [
    [0.0, 5.84, "Péra, a água começa com H, mas é uma das exceções, lembra? Ela não é um ácido."]
  ],
  "dicag-ac3_v3": [
    [0.0, 4.72, "Calma aí… Lembra que a fórmula dos ácidos sempre começa com H."]
  ],
  "dicag-ac2_v3": [
    [0.0, 4.72, "Péra, os ácidos têm o H bem no começo da fórmula. Olha de novo."]
  ],
  "dicag-ac1_v3": [
    [0.0, 5.04, "Não, calma. Os ácidos começam com H na frente da fórmula, lembra?"]
  ],
  "quiz5-4": [
    [0.0, 3.32, "Mais uma: hidróxido de amônio."]
  ],
  "dialogo1.7WH3PO2.H3BO3_v3": [
    [0, 2.08, "Caramba, você errou!"],
    [2.08, 4.48, "Esse ácido aí é uma exceção, tá bom?"],
    [4.48, 10.85, "Tem três H na fórmula, mas só um H⁺ é liberado na água, por isso é um monoácido."],
    [10.85, 12.16, "Pode olhar na equação aí."]
  ],
  "dialogo1.7WH3PO3_v3": [
    [0, 1.84, "Poxa, você errou!"],
    [1.84, 7.32, "Esse ácido tem três H na fórmula, mas só dois ionizam, por isso é um diácido."],
    [7.32, 8.56, "Pode olhar na equação aí."]
  ],
  "dialogo1.7R4": [
    [0.0, 2.16, "Que pena, você errou."],
    [2.16, 7.64, "Essa base libera quatro hidróxidos, então só pode ser uma tetrabase."]
  ],
  "dialogo1.7R3": [
    [0.0, 2.32, "Que pena, você errou."],
    [2.32, 7.56, "Essa base libera três hidróxidos, então só pode ser uma tribase."]
  ],
  "dialogo1.7R2": [
    [0.0, 2.24, "Que pena! Você errou."],
    [2.24, 7.0, "Essa base libera dois hidróxidos, então é uma dibase."]
  ],
  "dialogo1.7R1": [
    [0.0, 2.24, "Que pena, você errou."],
    [2.24, 5.88, "Se só libera um hidróxido, é uma monobase."]
  ],
  "dialogo1.6R": [
    [0.0, 3.76, "Não, calma aí. Se é de um metal da família 1A,"],
    [3.76, 8.12, "ou se é o hidróxido de amônio, a base é solúvel, não é?"]
  ],
  "dialogo1.6W": [
    [0.0, 6.0, "Não, calma aí. Se não é da família 1A, nem da 2A, nem o amônio,"],
    [6.0, 8.92, "a base é praticamente insolúvel, não é?"]
  ],
  "quiz4-3E_v2": [
    [0.0, 2.24, "Hmm, não é bem isso."],
    [2.24, 6.0, "Lembra o que acontece com uma base quando ela se dissolve na água…"],
    [6.0, 7.56, "Tenta de novo."]
  ],
  "quiz4-4E_v2": [
    [0.0, 6.52, "Quase! Lembra: quanto mais íons OH⁻ na solução, mais forte é a base."],
    [6.52, 9.56, "Começa pela mais fraca e tenta de novo."]
  ],
  "quiz4-5E_v2": [
    [0.0, 6.0, "Calma. Uma base fraca produz poucos íons, e aí passa pouca corrente elétrica."],
    [6.0, 9.16, "Olha o brilho das lâmpadas e tenta de novo."]
  ],
  "quiz4-6E_v2": [
    [0.0, 2.76, "Calma. Lembra das bases fortes:"],
    [2.76, 7.52, "família 1A e família 2A, menos o berílio e o magnésio."],
    [7.52, 10.44, "O resto é fraco. Tenta de novo."]
  ],
  "quiz4-7E_v3": [
    [0.0, 5.6, "Pera aí. As bases de metais das famílias 1A e 2A são fortes."],
    [5.6, 7.92, "Exceto as do berílio e do magnésio."],
    [7.92, 9.48, "Tenta de novo."]
  ],
  "quiz4-2Ea_v2": [
    [0.0, 3.96, "Quase! Conta quantos grupos OH tem na fórmula,"],
    [3.96, 6.6, "sem esquecer o número fora do parêntese."],
    [6.6, 8.12, "Tenta de novo."]
  ],
  "quiz4-2Eb_v2": [
    [0.0, 6.4, "Opa, cuidado: a amônia não tem OH na fórmula, mas libera um OH⁻ na água."],
    [6.4, 7.88, "Tenta de novo."]
  ],
  "dica3": [
    [0.0, 4.16, "O ânion liberado pelas bases é sempre o OH⁻."],
    [4.16, 9.08, "Já o cátion será formado pelo metal, ou seja, K⁺."]
  ],
  "dica2": [
    [0.0, 2.6, "Para saber qual frasco contém a base,"],
    [2.6, 6.24, "basta mergulhar o tornassol vermelho em cada solução."],
    [6.24, 9.4, "Na presença de base, ele fica azul."]
  ],
  "Ex. lávaia1a": [
    [0.0, 1.54, "Lá vai a primeira."]
  ],
  "dialogo1.8C": [
    [0.0, 2.8, "Muito bem, agora vamos pra amônia."],
    [2.8, 7.76, "Repare que, pura, ela é um gás, ou seja, não dá pra usar a espátula."],
    [7.76, 12.8, "Vamos precisar daquele aparelho mais sofisticado, tipo este aqui."],
    [13.02, 16.48, "Pronto, basta apertar aquele botão ali pra abrir a tubulação"],
    [16.48, 21.04, "e borbulhar exatamente 100 moléculas de NH₃ na água."],
    [21.04, 24.28, "Vamos ver quantas formam OH⁻."]
  ],
  "dialogo1.8D": [
    [0.0, 4.48, "Olha só a diferença na quantidade de OH⁻ que essa base libera na água,"],
    [4.48, 7.76, "com a mesma quantidade de partículas!"],
    [7.76, 14.96, "Vamos aos números: das 100 moléculas borbulhadas na água, só 1 reagiu e formou OH⁻."],
    [14.96, 20.0, "Ou seja, o grau de ionização dessa base é de apenas 1%!"],
    [20.0, 22.8, "Por isso, ela é uma base fraca!"],
    [22.8, 28.16, "Agora, olha que curioso: apesar de fraca, a amônia tem um cheiro fortíssimo,"],
    [28.16, 33.2, "irrita os olhos e as vias respiratórias e é perigosa em grande quantidade."],
    [33.2, 37.75, "Mais uma prova de que força não tem nada a ver com periculosidade!"],
    [38.19, 43.04, "E aí, deu pra sacar por que o NaOH é mais forte que a amônia?"],
    [43.04, 49.68, "As duas liberam OH⁻, mas, pra mesma quantidade, o NaOH libera muito mais."],
    [49.68, 51.88, "Por isso, é mais forte."]
  ],
  "dialogo1.8E": [
    [0.0, 2.56, "Tá, agora, deixa eu te mostrar a convenção"],
    [2.56, 6.55, "que os químicos usam pra classificar a força das bases."],
    [7.4, 10.24, "Nos ácidos, eram três categorias, lembra?"],
    [10.24, 12.84, "Fraco, moderado e forte."],
    [13.12, 16.32, "Nas bases, os livros costumam usar só duas:"],
    [16.32, 19.2, "as fortes, que se dissociam quase totalmente,"],
    [19.2, 22.68, "com o α perto de 100%, e as fracas,"],
    [22.68, 28.72, "que liberam pouquíssimos OH⁻, com o α bem baixo, menor que 5%."],
    [28.72, 30.04, "É isso!"]
  ],
  "dialogo1.8F_v2": [
    [0.0, 5.92, "Muito bem! A força de uma base é expressa pelo α, o grau de dissociação."],
    [5.92, 9.48, "E a lupa aqui é uma forma lúdica de estimar essa força,"],
    [9.48, 14.4, "mas não esqueça que mostrar os íons na solução é só um recurso didático."],
    [14.4, 17.88, "Na prática, eles são invisíveis!"],
    [17.97, 22.84, "Então, como os químicos sabem se uma base liberou mais ou menos íons?"],
    [23.2, 26.6, "Se você já fez o app de ácidos, já sabe a resposta:"],
    [26.6, 29.99, "medindo a condutibilidade elétrica da solução!"],
    [29.99, 33.4, "Pra isso, a gente usa um aparelho como este aqui."]
  ],
  "dialogo1.8K": [
    [0.0, 6.16, "Certo, vamo treinar com um exemplo: o hidróxido de potássio, KOH, aqui."],
    [6.16, 10.2, "Repare que o metal dele é o potássio, que é da família 1A."],
    [10.2, 15.64, "Pronto! E, quando o metal é da família 1A, a base é…"]
  ],
  "dialogo1.8KR": [
    [0.0, 1.84, "Forte, isso mesmo."],
    [1.84, 3.4, "Parabéns!"]
  ],
  "dialogo1.8KW": [
    [0.0, 4.86, "Opa, calma aí... Olha de novo pra nossa tabelinha ali em cima:"],
    [4.86, 9.11, "o potássio é da família 1A, a dos metais alcalinos."],
    [9.11, 12.56, "E as bases dos metais alcalinos são fortes, lembra?"],
    [12.56, 14.04, "Tenta de novo!"]
  ],
  "dialogo1.8L": [
    [0.0, 6.88, "Agora, veja este outro exemplo: o hidróxido de ferro III, Fe(OH)₃."],
    [6.88, 12.72, "O ferro não é da família 1A, nem da 2A: é um metal de transição."],
    [12.72, 18.68, "E, quando o metal não é da 1A nem da 2A, a base é o quê, mesmo?"]
  ],
  "dialogo1.8LR": [
    [0.0, 2.84, "É isso mesmo! Fraca!"]
  ],
  "dialogo1.8LW": [
    [0.0, 2.52, "Hmm, não é bem isso."],
    [2.63, 6.8, "O ferro não é da família 1A nem da 2A, lembra?"],
    [6.8, 11.36, "E, tirando essas duas famílias, todas as bases são fracas."],
    [11.36, 12.92, "Tenta de novo!"]
  ],
  "dialogo1.8M": [
    [0.0, 6.48, "Agora, vamos pro último exemplo: o leite de magnésia, Mg(OH)₂, aqui."],
    [6.48, 9.48, "Repare que o magnésio é da família 2A."],
    [9.48, 11.67, "Então ele seria forte, certo?"],
    [12.4, 14.48, "Mas lembra das exceções?"],
    [14.48, 17.08, "Então, essa base é…"]
  ],
  "dialogo1.8MR": [
    [0.0, 5.36, "Perfeito: fraca! O magnésio é uma das exceções da família 2A."],
    [5.36, 7.52, "Parabéns, você entendeu!"],
    [7.52, 11.04, "Sobre classificação de bases, é basicamente isso…"],
    [11.04, 14.56, "No próximo tópico, vamos aprender a dar nome a essas bases,"],
    [14.56, 17.16, "que é a última parte deste aplicativo."],
    [17.28, 22.92, "Mas, antes, toque no quiz ali pra gente ver o quanto você aprendeu neste tópico."]
  ],
  "dialogo1.8MW": [
    [0.0, 4.64, "Hmm, quase! O magnésio é da família 2A,"],
    [4.64, 8.36, "mas é uma das duas exceções, junto com o berílio."],
    [8.38, 12.08, "Os livros classificam o hidróxido de magnésio como fraco,"],
    [12.08, 17.91, "porque ele quase não se dissolve e, por isso, libera pouquíssimo OH⁻ na água."],
    [17.91, 19.4, "Tenta de novo!"]
  ],
  "dialogo1.9_v4": [
    [0.0, 3.64, "Uuufffaa… Chegamos à última parte!"],
    [3.76, 6.88, "Falta só aprender as regras de nomenclatura das bases,"],
    [6.88, 9.84, "usando a fórmula química como ponto de partida."],
    [9.84, 14.76, "E a notícia boa é que a nomenclatura das bases é bem mais simples que a dos ácidos,"],
    [14.76, 17.08, "pois as bases são compostos iônicos,"],
    [17.08, 20.84, "e a regra pra esse tipo de substância é bem simples!"],
    [20.87, 25.08, "A regra geral funciona assim: primeiro, vem o nome do ânion…"],
    [25.08, 28.68, "+ “de”… + o nome do cátion."],
    [28.7, 31.28, "Como nas bases o ânion é sempre o hidróxido,"],
    [31.28, 34.8, "conforme já vimos, a regra fica: hidróxido…"],
    [34.8, 38.0, "+ “de”… + o nome do cátion."],
    [38.0, 39.96, "É isso. Simples, né?"],
    [40.06, 42.6, "Tá, mas calma, que tem uma ressalva:"],
    [42.6, 47.32, "essa regra vale pras bases em que o cátion tem NOX fixo, ou seja,"],
    [47.32, 53.44, "os cátions das famílias 1A e 2A, mais o alumínio, a prata e o zinco."],
    [53.44, 55.56, "É isso. Bora testar?"],
    [55.58, 59.2, "Certo, vamos fazer um exemplo: o NaOH aqui."],
    [59.2, 62.24, "Vamo lá. O sódio é da família 1A."],
    [62.24, 65.6, "Tem NOX fixo. Então fica: “hidróxido”…"],
    [65.6, 68.35, "+ “de”… e o cátion é o…"],
    [68.35, 69.05, "“sódio”."],
    [69.05, 72.97, "Pronto. Tá aí. Hidróxido de sódio."],
    [72.97, 74.53, "Facílimo, né?"]
  ],
  "dialogo1.9B_v2": [
    [0.0, 4.6, "Vamos pro exemplo 2 agora: o Mg(OH)₂."],
    [4.71, 8.95, "O magnésio é da família 2A, então tem NOX fixo."],
    [8.95, 11.68, "O nome fica: hidróxido…"],
    [11.68, 13.87, "de… e o cátion é o…"],
    [13.87, 17.24, "magnésio. Pronto. Hidróxido de magnésio."],
    [17.24, 18.3, "Já foi!"],
    [18.3, 23.32, "Repara que o número de hidróxidos aqui não interfere em nada no nome, ok?"]
  ],
  "dialogo1.9C_v2": [
    [0.0, 1.8, "Bom, pra não ficar muito longo,"],
    [1.8, 6.28, "vamo colocar algumas bases com NOX fixo e seus nomes."],
    [6.3, 9.32, "Esse aqui… é o hidróxido de alumínio."],
    [9.6, 13.0, "Esse é o… hidróxido de amônio."],
    [13.2, 16.6, "Esse é o… hidróxido de potássio."],
    [16.8, 19.64, "Esse… hidróxido de cálcio."],
    [19.76, 22.44, "Esse… hidróxido de bário."],
    [22.56, 25.32, "Esse… hidróxido de prata."],
    [25.34, 28.2, "E esse… hidróxido de zinco."]
  ],
  "dialogo1.9D": [
    [0.0, 1.84, "Por enquanto tá fácil, né?"],
    [1.84, 5.8, "Vamos pro último exemplo: Al(OH)₃."],
    [5.91, 8.48, "Pela regra… hidróxido…"],
    [8.48, 12.16, "de… alumínio. Hidróxido de alumínio!"],
    [12.16, 18.06, "É isso! Ele também é usado em remédios antiácidos, assim como o leite de magnésia."],
    [18.06, 22.0, "Tá, mas tem um tipo de base em que essa regra não basta."],
    [22.0, 24.2, "Toque na tela aí pra gente ver."]
  ],
  "dialogo1.9E": [
    [0.0, 4.84, "Muito bem… Agora vem a parte um pouco mais complicada."],
    [5.26, 8.72, "Alguns metais podem formar mais de uma base diferente,"],
    [8.72, 11.66, "dependendo do número de OH na fórmula."],
    [11.66, 13.88, "Olha o caso do ferro, por exemplo."],
    [14.11, 21.96, "Repare que o mesmo metal forma duas bases diferentes: o Fe(OH)₂ e o Fe(OH)₃!"],
    [22.0, 27.15, "Se a gente usar a regra de antes, as duas iam se chamar “hidróxido de ferro”."],
    [27.15, 30.36, "E agora? Como diferenciar uma da outra?"]
  ],
  "dialogo1.9F": [
    [0.0, 1.96, "Bom, pra resolver esse problema,"],
    [1.96, 6.8, "a gente vai usar de novo o número de oxidação, o NOX, do metal…"],
    [6.8, 10.12, "Sim… aquele mesmo dos ácidos!"],
    [10.22, 12.64, "Mas aqui é bem mais fácil, você vai ver."],
    [12.64, 17.08, "E, como o assunto aqui não é NOX, não vamos aprofundar o conceito."],
    [17.08, 19.92, "Vamos usar um jeito de calcular bem objetivo,"],
    [19.92, 22.47, "só pra aprender a dar nome mesmo, tá bom?!"],
    [22.47, 28.68, "Tá, vamos lá! Vamos começar por este exemplo aqui: o Fe(OH)₂."]
  ],
  "dialogo1.9G": [
    [0.0, 5.2, "Pra calcular o NOX do metal, que aqui é o ferro, a gente usa o hidróxido."],
    [5.2, 8.72, "E o hidróxido, o OH, tem carga −1."],
    [8.72, 10.44, "Guarde essa informação."],
    [10.96, 15.36, "Aqui são dois OH, ou seja, menos 1 vezes 2…"],
    [15.36, 20.64, "dá… −2. Pronto! Agora dá pra calcular o NOX do ferro,"],
    [20.64, 25.16, "porque a soma das cargas totais numa substância é sempre zero!"],
    [25.47, 31.16, "Então… que número precisamos colocar aqui em cima do ferro pra que a soma dê zero?"]
  ],
  "dialogo2": [
    [0.0, 3.12, "Tá, vamo continuar aplicando nos exemplos a seguir."],
    [3.12, 6.84, "O próximo é o Fe(OH)₃."],
    [7.04, 11.92, "Antes de dar o nome, precisamos do NOX do metal, que aqui é o ferro de novo."],
    [11.92, 15.52, "Vamos lá: cada OH é menos 1."],
    [15.52, 17.8, "Só que tem 3 OH na fórmula…"],
    [17.8, 20.64, "Ou seja… menos 1 vezes 3…"],
    [20.64, 27.72, "dáááá… menos 3! Sabendo que a soma tem que dar zero, qual deve ser o NOX do ferro?"]
  ],
  "dialogo2A": [
    [0.0, 4.52, "Muito bem, agora vamos usar a tabela pra dar nome à base."],
    [4.87, 7.44, "O NOX do ferro é mais 3."],
    [7.44, 11.16, "Esse é o menor ou o maior NOX do ferro?"]
  ],
  "dialogo2AR": [
    [0.0, 5.16, "Certo! Se é o maior, pela tabela, a terminação é ICO."]
  ],
  "dialogo2AW": [
    [0.0, 5.52, "Calma, olhe a tabela: os NOX do ferro são +2 e +3."],
    [5.52, 11.0, "O +3 é o maior. E, se é o maior, a terminação é ICO, não é?"]
  ],
  "dialogo2B": [
    [0.0, 4.52, "E, no jeito oficial, qual algarismo romano vai no nome?"]
  ],
  "dialogo2BR": [
    [0.0, 4.36, "Perfeito! NOX +3, algarismo III!"]
  ],
  "dialogo2BW": [
    [0.0, 5.0, "Não, olha direito: o algarismo romano é o próprio NOX do metal,"],
    [5.0, 7.88, "e o NOX do ferro aqui é +3."],
    [7.88, 9.56, "Então é III."]
  ],
  "dialogo2C": [
    [0.0, 6.48, "Então pronto! Pela tabela, descobrimos que a terminação é ICO, e o algarismo é III."],
    [6.48, 9.76, "Agora, o nome… ééééé…"],
    [9.76, 13.76, "hidróxido… ferro… ico…"],
    [13.76, 16.16, "férrico! Hidróxido férrico!"],
    [16.16, 19.92, "Ou, no jeito oficial, hidróxido de ferro III!"],
    [19.92, 23.08, "É isso! Tá aí mais um nome de base."]
  ],
  "dialogo2R": [
    [0.0, 5.16, "Exatamente! Você calculou o NOX do ferro: mais 3!"]
  ],
  "dialogo2W": [
    [0.0, 3.28, "Tá, deixa eu te dar um atalho pra você não errar mais."],
    [3.28, 6.96, "É assim: Como cada OH tem carga −1,"],
    [6.96, 11.12, "o NOX do metal é sempre igual ao número de OH da fórmula!"],
    [11.12, 15.08, "Aqui tem 3 OH… então o NOX do ferro é…"],
    [15.08, 17.56, "mais 3! Legal, né?"]
  ],
  "dialogo3": [
    [0.0, 4.44, "Ok, vamos pra mais um exemplo: o CuOH."],
    [4.56, 7.24, "Vamos começar pelo NOX do cobre."],
    [7.26, 9.84, "Mas ó, deixa eu te dar um atalho pro NOX."],
    [9.84, 14.64, "É útil e muito prático, e funciona pra todas as bases de um metal só."],
    [14.64, 21.56, "E é beeeeemmm fácil: É assim: o NOX do metal é igual ao número de OH da fórmula."],
    [21.56, 23.8, "Só isso! Bora testar?"]
  ],
  "dialogo3N_v2": [
    [0.0, 3.16, "Aqui tem só 1 OH. Então…"],
    [3.16, 5.44, "o NOX do cobre é mais 1!"],
    [5.44, 12.28, "Rápido e prático! Agora, vamos pro nome, mas, desta vez, sem a tabela, tá bom?"]
  ],
  "dialogo3A": [
    [0.0, 2.32, "O NOX do cobre é mais 1."],
    [2.32, 9.4, "Lembrando que o cobre pode ser +1 ou +2, esse é o menor ou o maior NOX dele?"]
  ],
  "dialogo3AR": [
    [0.0, 6.28, "Certo! É o menor. Se é o menor, lembre-se: a terminação é OSO."]
  ],
  "dialogo3AW": [
    [0.0, 5.08, "Calma, vamos lembrar: o cobre pode ser +1 ou +2."],
    [5.08, 10.52, "O +1 é o menor. E, se é o menor, a terminação é OSO, não é?"]
  ],
  "dialogo3B": [
    [0.0, 4.28, "E o cobre usa o nome em português ou em latim?"]
  ],
  "dialogo3BR": [
    [0.0, 3.32, "Perfeito! Em latim: cuprum."],
    [3.55, 9.8, "Prooonto… Já temos tudo pra dar nome à base: o nome em latim e a terminação OSO!"],
    [9.83, 12.2, "O nome dela é hidróxido…"],
    [12.2, 15.44, "cupr… oso… Hidróxido cuproso!"],
    [15.44, 19.84, "Tá aí! E, no jeito oficial, hidróxido de cobre I."],
    [19.84, 24.0, "Repare que, no jeito oficial, o nome do metal fica em português."],
    [24.0, 25.48, "Legal, né?"]
  ],
  "dialogo3BW": [
    [0.0, 6.04, "Não, pensa bem: o cobre é um dos metais que usam o nome em latim, cuprum."],
    [6.16, 12.71, "Muito bem… Já temos tudo pra dar nome à base: o nome em latim e a terminação OSO!"],
    [12.71, 15.08, "O nome dela é hidróxido…"],
    [15.08, 18.4, "cupr… oso… Hidróxido cuproso!"],
    [18.4, 23.4, "Tá aí! E, no jeito oficial, hidróxido de cobre I."]
  ],
  "dialogo1.5D": [
    [0.0, 4.4, "Olha, sobre equações de dissociação, é basicamente isso."],
    [4.4, 8.32, "Vamos fazer um quiz rapidinho pra ver o que você já aprendeu até aqui?"],
    [8.32, 10.44, "Toca ali pra gente começar!"]
  ],
  "dialogo1.6": [
    [0.0, 2.88, "Muito bem, vamos dar continuidade ao assunto!"],
    [2.88, 6.88, "Agora, vamos aprender a classificar as bases de Arrhenius."],
    [6.88, 10.56, "Tá, são vários os critérios de classificação de uma base,"],
    [10.56, 12.92, "mas vamos começar por um bem prático:"],
    [12.92, 17.6, "o quanto ela se dissolve na água, ou seja, a solubilidade."],
    [17.6, 21.28, "Pra começar, vamos analisar essas três colunas de bases."],
    [21.28, 23.12, "Olhe só pra essa coluna aqui."],
    [23.12, 27.04, "Perceba que todas essas bases são de metais da família 1A,"],
    [27.04, 32.56, "os metais alcalinos, mais o hidróxido de amônio, NH₄OH."],
    [32.56, 35.12, "Elas se dissolvem muito bem na água."],
    [35.12, 39.16, "Nesse caso, chamamos elas de bases solúveis!"],
    [39.18, 41.62, "Agora, olha essa outra coluna:"],
    [41.62, 46.22, "são bases de metais da família 2A, os alcalinoterrosos."],
    [46.22, 48.42, "Elas se dissolvem só um pouco."],
    [48.42, 51.49, "São as bases pouco solúveis!"],
    [51.49, 54.62, "Só fica de olho em duas exceções dessa família:"],
    [54.62, 59.54, "o hidróxido de berílio e o hidróxido de magnésio, o leite de magnésia."],
    [59.54, 62.34, "Esses quase não se dissolvem."],
    [62.36, 68.56, "Por fim, a última coluna: todas as outras bases, como as de ferro, cobre e alumínio."],
    [68.56, 71.24, "Elas são praticamente insolúveis!"],
    [71.24, 75.12, "Pegou?! Família 1A e amônio: solúveis."],
    [75.12, 77.84, "Família 2A: pouco solúveis."],
    [77.84, 80.96, "O resto: praticamente insolúveis!"],
    [80.96, 82.56, "Moleza, né?!"]
  ],
  "dialogo1.7": [
    [0.0, 3.2, "A próxima classificação também é bem simples."],
    [3.2, 9.84, "Ela leva em conta quantos hidróxidos, os íons OH⁻, a base libera na dissociação."],
    [9.84, 12.32, "Vejamos esses quatro exemplos aqui."],
    [12.32, 17.44, "Agora… deixa eu montar a equação de dissociação delas rapidinho…"],
    [17.44, 22.76, "Pronto! Agora vamo classificar uma por uma, começando pelo NaOH aqui:"],
    [22.94, 26.13, "Repare que essa base libera apenas um hidróxido."],
    [26.13, 29.44, "Pela classificação, então, a gente chama ela de…"],
    [29.44, 32.68, "mono… base. Monobase!"]
  ],
  "dialogo1.71_v2": [
    [0.0, 2.48, "Agora olhe pro Ca(OH)₂ aqui."],
    [2.48, 4.72, "Ele libera dois hidróxidos."],
    [4.72, 7.2, "Nesse caso, chamamos ele de di…"],
    [7.2, 9.64, "base. Dibase!"]
  ],
  "dialogo1.72_v2": [
    [0.0, 5.28, "Tá, Al(OH)₃ agora: Repare, ele libera três hidróxidos."],
    [5.28, 9.0, "É uma tri… base! Tribase!"]
  ],
  "dialogo1.73": [
    [0.0, 5.4, "Por último, o Pb(OH)₄: Veja, libera quatro hidróxidos."],
    [5.4, 7.92, "É uma tetra… base."],
    [7.92, 11.32, "Tetrabase! Facinho, né?!"]
  ],
  "dialogo1.7A_v3": [
    [0.0, 5.64, "Muito bem. E aqui, diferente dos ácidos, a boa notícia é que, nas bases,"],
    [5.64, 10.64, "o número de OH na fórmula coincide com o número de hidróxidos liberados."],
    [10.64, 14.68, "Não tem aquelas pegadinhas dos hidrogênios ionizáveis!"],
    [14.7, 19.68, "Mas tem um cuidado que você precisa tomar em se tratando de fórmula: a amônia."],
    [19.68, 20.92, "Quer ver?"],
    [21.14, 26.22, "Repare que a amônia, NH₃, não tem nenhum OH na fórmula."],
    [26.22, 29.38, "Então, como a gente classifica essa base?"],
    [29.38, 31.78, "Vamo pra equação de ionização dela."],
    [31.78, 37.7, "Veja: Cada molécula de amônia, reagindo com a água, forma um OH⁻."],
    [37.7, 41.62, "Bom, se libera um hidróxido, então ela é umaaa…"],
    [41.62, 44.7, "monobase! Faz sentido, né?"]
  ],
  "dialogo1.7A1B": [
    [0, 3.6, "Antes de seguir, deixa eu te mostrar por que isso acontece."],
    [3.7, 7.6, "Olha a estrutura dele."],
    [7.82, 12.75, "Perceba que, dos três hidrogênios, só dois estão ligados a oxigênios."],
    [12.84, 15.35, "E é justamente esse o segredo:"],
    [15.38, 21.3, "nos oxiácidos, em geral, os hidrogênios ionizáveis são os que estão ligados ao oxigênio."],
    [21.38, 24.6, "Por isso, só esses dois saem."],
    [29.2, 32.7, "Já este outro aqui está ligado direto ao fósforo."],
    [32.75, 36.8, "E o fósforo segura os elétrons quase do mesmo jeito que o hidrogênio,"],
    [36.85, 40.5, "então a água não consegue arrancar esse hidrogênio."],
    [41.3, 42.1, "Sacou?"],
    [42.15, 45.0, "É por isso que ele é um diácido."]
  ],
  "próxima_v2": [
    [0, 0.97, "Próxima!"]
  ],
  "próximo_v2": [
    [0, 0.97, "Próximo!"]
  ],
  "maisuma_v2": [
    [0, 0.99, "Mais uma!"]
  ],
  "eesseaqui_v2": [
    [0, 1.09, "E esse aqui?"]
  ],
  "maisesse_v2": [
    [0, 1.02, "Mais esse!"]
  ],
  "sómaisesse_v2": [
    [0, 1.2, "Só mais esse!"]
  ],
  "essaagora_v2": [
    [0, 1.12, "Essa agora!"]
  ],
  "isso!_v2": [
    [0, 1.0, "Isso!"]
  ],
  "muitobem!_v2": [
    [0, 1.12, "Muito bem!"]
  ],
  "boa!_v2": [
    [0, 0.93, "Boa!"]
  ],
  "dialogo1.7E1-H3PO3": [
    [0, 1.2, "Perfeito!"],
    [1.2, 4.08, "O H₃PO₃ é uma exceção:"],
    [4.08, 7.6, "tem três hidrogênios na fórmula, mas é um diácido."],
    [7.6, 8.48, "Muito bem!"]
  ],
  "dialogo1.7E2-H3PO3": [
    [0, 0.8, "Isso!"],
    [0.8, 3.4, "De novo, você acertou a exceção:"],
    [3.4, 6.36, "o H₃PO₃ é um diácido."],
    [6.36, 7.2, "Mandou bem!"]
  ],
  "dialogo1.7E3-H3PO3": [
    [0, 1.12, "Caramba!"],
    [1.12, 3.68, "Você acertou as três exceções!"],
    [3.68, 7.52, "O H₃PO₃ também engana, mas é um diácido."],
    [7.52, 8.32, "Parabéns!"]
  ],
  "dialogo1.7E1-H3PO2": [
    [0, 1.28, "Perfeito!"],
    [1.28, 3.92, "O H₃PO₂ é uma exceção:"],
    [3.92, 7.64, "tem três hidrogênios na fórmula, mas é um monoácido."],
    [7.64, 8.48, "Muito bem!"]
  ],
  "dialogo1.7E2-H3PO2": [
    [0, 0.88, "Isso!"],
    [0.88, 3.52, "De novo, você acertou a exceção:"],
    [3.52, 6.6, "o H₃PO₂ é um monoácido."],
    [6.6, 7.44, "Mandou bem!"]
  ],
  "dialogo1.7E3-H3PO2": [
    [0, 1.12, "Caramba!"],
    [1.12, 3.68, "Você acertou as três exceções!"],
    [3.68, 7.68, "O H₃PO₂ também engana, mas é um monoácido."],
    [7.68, 8.48, "Parabéns!"]
  ],
  "dialogo1.7E1-H3BO3": [
    [0, 1.28, "Perfeito!"],
    [1.28, 4.32, "O H₃BO₃ é uma exceção:"],
    [4.32, 8.04, "tem três hidrogênios na fórmula, mas é um monoácido."],
    [8.04, 8.88, "Muito bem!"]
  ],
  "dialogo1.7E2-H3BO3": [
    [0, 0.88, "Isso!"],
    [0.88, 3.48, "De novo, você acertou a exceção:"],
    [3.48, 6.64, "o H₃BO₃ é um monoácido."],
    [6.64, 7.6, "Mandou bem!"]
  ],
  "dialogo1.7E3-H3BO3": [
    [0, 1.2, "Caramba!"],
    [1.2, 3.68, "Você acertou as três exceções!"],
    [3.68, 7.84, "O H₃BO₃ também engana, mas é um monoácido."],
    [7.84, 8.64, "Parabéns!"]
  ],
  "perfeito!": [
    [0, 1.18, "Perfeito!"]
  ],
  "excelente!": [
    [0, 1.18, "Excelente!"]
  ],
  "dialogo1.8": [
    [0.0, 3.76, "Muito bem, vamos ver outra forma de classificar as bases."],
    [3.76, 7.28, "Por exemplo, podemos classificá-las pela força delas."],
    [7.28, 11.56, "Ou seja, saber se uma base é forte ou fraca."],
    [11.65, 16.04, "Mas antes, vamos tirar logo uma coisa do caminho, como fizemos nos ácidos:"],
    [16.04, 21.0, "a força de uma base NÃO tem nada a ver com o nível de periculosidade dela."],
    [21.0, 26.63, "Uma base ser forte ou fraca não quer dizer que ela seja mais ou menos perigosa."],
    [27.0, 32.88, "A força de uma base tem a ver com a facilidade com que ela libera íons OH⁻ na água."],
    [32.88, 36.52, "Entenda assim: “Pra mesma quantidade de base dissolvida,"],
    [36.52, 41.0, "quanto mais OH⁻ ela libera, mais forte será essa base.”"],
    [41.0, 42.12, "Sacou?!"]
  ],
  "dialogo1.81": [
    [0.0, 3.48, "Certo, deixa eu te mostrar isso na prática."],
    [3.5, 7.56, "Olhe estas duas bases aqui na nossa bancada: o hidróxido de sódio,"],
    [7.56, 13.58, "em pastilhas, e a amônia, que, pura, é um gás, cada um no seu recipiente."],
    [13.58, 17.92, "Agora vem a ideia-chave: quando colocamos uma base dessas na água,"],
    [17.92, 20.72, "nem sempre ela libera OH⁻ por inteiro!"],
    [20.72, 24.48, "Quer ver?! Vamos começar pelo hidróxido de sódio."],
    [24.48, 27.96, "Pegue a espátula aí e pegue um pouco das pastilhas!"]
  ],
  "dica1.7-a_v2": [
    [0.0, 3.72, "Quase! Olha o número do lado de fora do parêntese:"],
    [3.72, 6.8, "ele diz quantos grupos OH tem a fórmula."],
    [6.8, 8.28, "Tenta de novo!"]
  ],
  "dica1.7-b_v2": [
    [0.0, 3.92, "Ainda não! O nome vem do número de hidróxidos:"],
    [3.92, 9.48, "mono é um, di é dois, tri é três e tetra é quatro."],
    [9.48, 10.72, "Quantos tem nessa?"],
    [10.72, 12.28, "Tenta de novo!"]
  ],
  "dica1.7-po": [
    [0, 3.2, "Opa! Esse aí é uma das três exceções."],
    [3.25, 8.0, "Lembra da estrutura dele: só saem os hidrogênios ligados ao oxigênio."],
    [8.1, 9.1, "Quantos são?"],
    [9.15, 10.25, "Tenta de novo!"]
  ],
  "dica1.7-bo": [
    [0, 3.35, "Opa! Esse aí é uma das três exceções."],
    [3.4, 6.98, "Lembra do boro: ele puxa o OH da água."],
    [7.0, 9.35, "E aí, sobram quantos H⁺?"],
    [9.4, 10.5, "Tenta de novo!"]
  ],
  "dialogo1.8A": [
    [0.0, 2.76, "Pronto! Agora, só um detalhe:"],
    [2.76, 7.84, "considere que cada porção da espátula tem só 100 unidades de NaOH."],
    [7.84, 12.28, "Na vida real, uma pastilhinha tem bilhões de trilhões delas,"],
    [12.28, 17.26, "mas, como isso é uma simulação, a gente pode fazer essa consideração, certo?!"],
    [17.26, 21.4, "Enfim… Vai lá! Coloca essas 100 unidades na água!"]
  ],
  "dialogo1.8B": [
    [0.0, 4.48, "Tá, deixa eu colocar a lupa mágica aqui eeee…"],
    [4.48, 6.52, "Olha só que legal…"],
    [6.52, 9.68, "Das 100 unidades de NaOH que você colocou ali,"],
    [9.68, 13.91, "praticamente todas se dissociaram e liberaram OH⁻!"],
    [13.91, 17.2, "Ou seja, o grau de dissociação dessa base,"],
    [17.2, 22.32, "representado pela mesma letra grega “alfa” aqui, fica perto de 100%."],
    [22.32, 25.12, "Isso é muito! Pelo critério químico,"],
    [25.12, 29.68, "uma base que se dissocia quase toda é classificada como forte, tá bom?!"],
    [29.68, 34.68, "E, pra reforçar o que eu falei lá no início: o hidróxido de sódio é forte,"],
    [34.68, 37.84, "e também é muito perigoso, porque é corrosivo."],
    [37.84, 39.4, "Mas isso é uma coisa à parte."],
    [39.4, 43.88, "Daqui a pouco você vai ver uma base fraca que também é perigosa!"]
  ],
  "dialogo1.8G_v2": [
    [0.0, 5.35, "Olha só: bem aqui tem uma lâmpada, ligada numa fonte de energia."],
    [5.35, 7.36, "E aqui estão os dois eletrodos,"],
    [7.36, 11.35, "por onde a corrente vai passar pela solução, levada pelos íons."],
    [11.68, 14.4, "Antes de prosseguir, vamos ligar o aparelho."],
    [14.4, 16.92, "Toque aqui pra ativar o circuito."]
  ],
  "dialogo1.8G1": [
    [0.0, 5.64, "Certo! Agora, toque aqui pra escolher uma das bases da lista pra testar."]
  ],
  "dialogo1.8G2_v3": [
    [0.0, 4.88, "Pronto! Agora, toque aqui no suporte pra descer os eletrodos até o líquido."]
  ],
  "dialogo1.8G3forte_v2": [
    [0.0, 4.68, "Muito bem! A lâmpada acendeu de forma bem intensa, né?!"],
    [4.7, 8.08, "Isso quer dizer que a base escolhida é bem forte!"],
    [8.08, 12.0, "Lembre-se: quanto mais íons na solução uma base produz,"],
    [12.0, 16.16, "mais corrente elétrica passa e mais forte é o brilho da lâmpada."],
    [16.16, 20.72, "Então, o brilho dá uma ideia visual da força da base."],
    [20.72, 23.42, "Olha essa outra base em comparação."],
    [23.42, 25.92, "Tá vendo a lâmpada bem fraquinha?"],
    [25.92, 28.64, "É porque essa base libera poucos íons."],
    [28.64, 30.92, "Logo, é uma base fraca!"]
  ],
  "dialogo1.8G3fraco_v2": [
    [0.0, 4.3, "Olha que legal. A lâmpada acendeu bem fraquinha, né?!"],
    [4.3, 7.36, "Isso significa que a base escolhida é fraca!"],
    [7.36, 11.84, "Lembre-se: uma base fraca vai liberar poucos íons na solução,"],
    [11.84, 14.68, "por isso a condução elétrica é tímida aí."],
    [14.68, 18.8, "Então, o brilho dá uma ideia visual da força da base."],
    [18.8, 21.42, "Olha essa outra base em comparação."],
    [21.42, 23.76, "Tá vendo a lâmpada bem intensa?"],
    [23.76, 26.48, "É porque essa base libera muitos íons."],
    [26.48, 28.84, "Logo, é uma base forte!"]
  ],
  "dialogo1.8G3fixo_v2": [
    [0.0, 2.52, "Só um detalhe: em todos os béqueres,"],
    [2.52, 5.88, "a gente colocou a mesma quantidade de base, tá bom?"],
    [6.23, 11.36, "Só que o Mg(OH)₂ e o Al(OH)₃ quase não se dissolvem"],
    [11.36, 14.93, "e, por isso, liberam pouquíssimo OH⁻."],
    [14.93, 17.49, "Teste outras bases aí pra você ter uma ideia"],
    [17.49, 21.21, "da força delas a partir da condutibilidade elétrica!"],
    [21.21, 24.73, "Testa a água também, pra relembrar o que acontece com ela."]
  ],
  "dialogo1.8H": [
    [0.0, 4.68, "Muito bem. Falta só mais uma coisa sobre a força das bases…"],
    [4.93, 9.04, "Você sabia que, assim como nos ácidos, dá pra estimar a força delas"],
    [9.04, 13.56, "sem precisar do grau de dissociação nem do teste de condutibilidade?!"],
    [13.6, 17.28, "Sim! Dá pra estimar só olhando pra fórmula da base,"],
    [17.28, 19.68, "e com a ajuda da tabela periódica!"],
    [19.68, 21.64, "É isso que vou te mostrar agora."],
    [21.64, 23.96, "Toca na tela aí pra gente começar!"]
  ],
  "dialogo1.8I": [
    [0.0, 4.32, "Certo, vamos ver como estimar a força da base pela fórmula."],
    [4.32, 6.56, "Basta olhar qual é o metal dela."],
    [6.56, 8.82, "Vamos começar pelas fortes."],
    [9.12, 13.44, "As bases fortes são as dos metais da família 1A, os alcalinos,"],
    [13.44, 19.92, "como o NaOH e o KOH, e as da família 2A, os alcalinoterrosos,"],
    [19.92, 23.64, "como o Ca(OH)₂ e o Ba(OH)₂."],
    [23.64, 26.96, "Pronto! Essas são as bases fortes."],
    [26.96, 32.2, "Mas, de novo, tem duas exceções na família 2A: o hidróxido de berílio,"],
    [32.2, 37.2, "Be(OH)₂, e o hidróxido de magnésio, Mg(OH)₂."],
    [37.2, 39.92, "Os livros classificam esses dois como fracos,"],
    [39.92, 45.64, "porque quase não se dissolvem e, por isso, liberam pouquíssimo OH⁻ na água."]
  ],
  "dialogo1.8J": [
    [0.0, 2.08, "Tá, as fracas agora."],
    [2.08, 8.55, "Essa é ainda mais fácil: tirando as fortes, todas as outras bases são fracas!"],
    [8.55, 12.92, "Ou seja: as bases dos outros metais, como o ferro, o cobre,"],
    [12.92, 17.36, "o zinco e o alumínio, as duas exceções da família 2A,"],
    [17.36, 25.92, "o Be(OH)₂ e o Mg(OH)₂, e também a amônia, NH₃, ou NH₄OH,"],
    [25.92, 30.3, "que, como você viu na lupa, libera pouquíssimos OH⁻."],
    [30.3, 36.36, "Resumindo: família 1A e família 2A, menos berílio e magnésio, são fortes."],
    [36.36, 38.52, "O resto é fraco!"]
  ],
  "dialogo1.8h2o_v5": [
    [0.0, 4.16, "Olha que interessante. Com a água pura, a lâmpada não acende!"],
    [4.48, 9.12, "Ela até se ioniza, mas tão pouquinho que quase não tem íons livres,"],
    [9.2, 12.8, "e aí a corrente que passa é fraca demais pra acender a lâmpada."],
    [13.04, 15.2, "Sem íons, sem condutibilidade!"],
    [16.15, 17.76, "Pode continuar testando aí."],
    [17.8, 20.95, "Ou, quando quiser, clique em OK pra continuar."]
  ],
  "dialogo1.9GR": [
    [0.0, 5.04, "Exatamente! Pronto, você calculou o NOX do ferro: mais 2!"],
    [5.04, 6.44, "Muito bem…"]
  ],
  "dialogo1.9GW": [
    [0.0, 6.99, "Calma, vamos pensar: cada OH aqui é menos 1, e são dois, então dá menos 2."],
    [6.99, 10.69, "Pra soma dar zero, o ferro só pode ser mais 2."],
    [10.69, 14.4, "Vamos conferir: mais 2 com menos 2 dá zero."],
    [14.4, 18.28, "Então tá certo: o NOX do ferro é mais 2."]
  ],
  "dialogo1.9H": [
    [0.0, 4.24, "Com o NOX calculado, tem dois jeitos de dar nome à base."],
    [4.24, 6.12, "Os dois são aceitos, tá bom?!"],
    [6.12, 8.48, "Você vai ver que é beeemmm simples."],
    [8.48, 13.64, "Vamos lá! O primeiro jeito é o oficial: depois do nome do metal,"],
    [13.64, 16.6, "a gente escreve o NOX em algarismo romano."],
    [16.6, 19.12, "Assim: hidróxido de ferro…"],
    [19.12, 23.48, "II. A gente lê “hidróxido de ferro dois”."],
    [23.84, 29.08, "O segundo jeito é o tradicional, e ele usa terminações, como nos ácidos."],
    [29.43, 32.64, "Cada um desses metais tem dois NOX possíveis."],
    [32.64, 34.47, "Olha a tabela aqui."],
    [34.47, 39.4, "Quando o metal tá com o menor dos dois NOX, a terminação é OSO."],
    [39.6, 43.64, "E, quando ele tá com o maior, a terminação é ICO."],
    [43.92, 49.52, "Ah, e alguns desses metais usam o nome em latim, como o enxofre nos ácidos, lembra?"],
    [49.52, 53.44, "O cobre vira cuprum, o estanho vira stannum,"],
    [53.44, 57.48, "o chumbo vira plumbum, e o ouro vira aurum."],
    [57.74, 63.04, "Pronto. É isso! Agora, vamos usar a tabela aí pra dar nome pra base."],
    [63.04, 65.48, "Toque na tela pra gente continuar."]
  ],
  "dialogo1.9H1": [
    [0.0, 2.48, "Certo, vamo seguir com a nomenclatura."],
    [2.48, 5.36, "O NOX do ferro aqui é +2."],
    [5.36, 10.04, "Pela tabela, esse é o menor ou o maior NOX do ferro?"]
  ],
  "dialogo1.9H1R": [
    [0.0, 5.64, "Certo! É o menor. E, se é o menor, a terminação é OSO."]
  ],
  "dialogo1.9H1W": [
    [0.0, 5.56, "Calma, olhe a tabela: os NOX do ferro são +2 e +3."],
    [5.56, 10.92, "O +2 é o menor. E, se é o menor, a terminação é OSO, né?"]
  ],
  "dialogo1.9H2": [
    [0.0, 5.72, "Tá… E, no jeito oficial, qual algarismo romano a gente coloca?"]
  ],
  "dialogo1.9H2R": [
    [0.0, 4.68, "Isso! O NOX é +2, então fica II."]
  ],
  "dialogo1.9H2W": [
    [0.0, 4.4, "Pera aí… O algarismo romano é o próprio NOX do metal."],
    [4.4, 6.16, "O do ferro deu +2."],
    [6.16, 8.6, "Então é II. Né?"]
  ],
  "dialogo1.9H3": [
    [0.0, 3.92, "Então pronto! Agora, vamos dar nome à substância…"],
    [3.92, 6.72, "No jeito tradicional: hidróxido…"],
    [6.72, 9.32, "ferro… com a terminação OSO…"],
    [9.32, 11.27, "Hidróxido ferroso!"],
    [11.27, 15.12, "E no jeito oficial: hidróxido de ferro II!"],
    [15.12, 17.4, "É isso! Conseguimos!"]
  ],
  "dica1": [
    [0.0, 5.16, "Para saber qual frasco contém a base, basta olhar para os íons em solução."],
    [5.16, 9.32, "Procure o frasco em que o único ânion é o OH⁻."]
  ],
  "dialogo_0.1": [
    [0.0, 3.84, "Muito bem. Antes de começar, deixa eu te dizer uma coisa:"],
    [3.84, 8.52, "esse aplicativo de bases tem a mesma introdução do aplicativo sobre ácidos."],
    [8.52, 13.52, "Ou seja, antes de falar sobre bases, a gente discute sobre o que são substâncias"],
    [13.52, 20.28, "inorgânicas e como identificar ácidos, bases, óxidos e sais pela fórmula química."],
    [20.77, 26.0, "Então, você pode escolher pular direto pra falar sobre bases ou começar do zero,"],
    [26.0, 30.8, "ideal pra quem não viu o aplicativo de ácidos ou quer rever os conceitos gerais."],
    [30.8, 32.28, "Como vai ser?"]
  ],
  "dialogo0": [
    [0.0, 3.6, "Olá… Seja bem-vindo a mais uma aula audiovisual"],
    [3.6, 7.0, "interativa desenvolvida pelo professor Amauri Junior!"],
    [7.0, 9.2, "E o assunto da vez éé…"],
    [9.2, 13.0, "bases! Na verdade, bases inorgânicas."],
    [13.11, 17.16, "A ideia aqui é aprender o geralzão, nada de aprofundar."],
    [17.55, 22.8, "Primeiro, vamos relembrar os tipos de substâncias inorgânicas e como diferenciá-las."],
    [22.8, 28.08, "Depois, sobre as bases, vamos ver a definição do químico sueco Svante Arrhenius,"],
    [28.08, 31.4, "alguns critérios de classificação e, principalmente,"],
    [31.4, 35.55, "as regras de nomenclatura desse grupo de substâncias, tá bom?!"],
    [35.55, 38.48, "Tudo isso é assunto do 1º ano do ensino médio"],
    [38.48, 41.88, "e é extremamente importante pra quem vai fazer o ENEM."],
    [42.06, 46.31, "A navegação do app é simples: clique aqui pra entrar no assunto."],
    [46.31, 51.56, "Quando tiver piscando, clique no play pra ouvir a aula e clique de novo pra pausar."],
    [51.58, 55.2, "Se precisar voltar a última fala, você clica bem aqui."],
    [55.2, 59.44, "Se precisar navegar por outros subtópicos, clique aqui no sumário."],
    [59.44, 63.08, "Dá pra mudar a velocidade de fala, colocar legendas e também"],
    [63.08, 67.64, "dá pra ir direto pra qualquer parte do assunto abordado, sem rodeios."],
    [67.66, 72.2, "No mais, é isso. Quando quiser, clique no play ali pra começar."]
  ],
  "dialogo1.1A_v4": [
    [0.0, 3.04, "Muito bem, vamo começar pelos ácidos…"],
    [3.04, 6.08, "Eles são bem fáceis de identificar pela fórmula."],
    [6.08, 8.4, "Quer ver?! Vamo lá:"],
    [9.06, 14.5, "Nas substâncias inorgânicas, a fórmula dos ácidos sempre vai começar com o H na"],
    [14.5, 15.74, "frente."],
    [16.06, 20.46, "Tá, dá uma olhada nesses exemplos de ácidos inorgânicos bem aqui."],
    [20.46, 24.38, "Veja que em todos eles, o hidrogênio fica na frente da fórmula,"],
    [24.38, 26.3, "exatamente como mencionamos."],
    [26.3, 27.38, "Tá vendo?"],
    [27.87, 32.18, "Mas fica de olho que existem duas exceções entre as substâncias compostas:"],
    [32.18, 37.62, "a água, H₂O, e a água oxigenada, H₂O₂."],
    [37.72, 41.29, "Elas começam com H, mas não entram no grupo dos ácidos,"],
    [41.29, 42.18, "tá bom?"],
    [42.6, 47.28, "Não vai esquecer: se começar com H e não for uma dessas exceções,"],
    [47.28, 49.72, "a substância deve ser um ácido."],
    [49.72, 54.4, "Olhe de novo pros exemplos aí e clica em “ok” pra gente ir pro próximo."]
  ],
  "dialogo1.1B": [
    [0.0, 4.24, "Certo, vamo pras bases, que são o assunto deste app…"],
    [4.24, 7.88, "Primeiro, a regra geral, que também é simples:"],
    [7.9, 13.38, "Quase todas as bases terminam com o grupo OH na fórmula química."],
    [13.4, 17.12, "Dá uma olhada nesses exemplos pra ver a regra na prática…"],
    [17.37, 20.28, "Percebe que todos terminam em OH?"],
    [20.28, 25.16, "Repare também que, antes do OH, quase sempre vem um metal."],
    [25.16, 30.52, "Ah! Tem uma exceção importante à regra geral: a amônia, NH₃."],
    [30.52, 34.89, "Ela não tem OH na fórmula, mas é uma base pelo critério químico,"],
    [34.89, 39.21, "e isso a gente vai ver direitinho mais à frente, neste app mesmo, tá bom?"],
    [39.21, 43.69, "Então já sabe: se a fórmula terminar em OH, ou se for a amônia,"],
    [43.69, 46.04, "a substância deve ser uma base."],
    [46.04, 50.0, "Olha aí e depois toca no OK pra gente ver os óxidos."]
  ],
  "dialogo1.1C_v4": [
    [0.0, 1.92, "Vamo pros óxidos agora."],
    [1.92, 6.94, "Começando pela regra geral: Se a substância tiver só dois elementos,"],
    [6.94, 10.9, "e um deles for o oxigênio escrito do lado direito da fórmula,"],
    [10.9, 13.18, "pronto: é um óxido!"],
    [13.5, 19.38, "Certo. Agora dá uma olhada bem de perto nesses exemplos e veja a regra geral!"],
    [19.71, 25.06, "Perceba: todos têm só dois elementos, com o oxigênio do lado direito da fórmula."],
    [25.06, 30.1, "Tá vendo? Tá, quando quiser, clique em ok que a gente vai pro último grupo:"],
    [30.1, 31.54, "os sais."]
  ],
  "dialogo1.1D": [
    [0.0, 2.88, "Muito bem, pra fechar, os sais."],
    [2.88, 5.4, "Aqui a gente vai por exclusão:"],
    [5.42, 9.58, "Se o composto não começa com H, não termina em OH,"],
    [9.58, 12.86, "não é binário com oxigênio e não é a amônia,"],
    [12.86, 18.74, "ou seja, se não é ácido, base, nem óxido, pronto, deve ser um sal!"],
    [18.76, 22.8, "Ok, vamos ver alguns exemplos aqui na nossa prateleira."],
    [23.13, 25.96, "Observe bem as fórmulas desses compostos."],
    [25.96, 30.12, "Nenhum deles começa com H nem termina em OH."],
    [30.12, 36.04, "Alguns até têm oxigênio, mas têm mais de dois elementos, então não são óxidos."],
    [36.04, 38.52, "Por isso, todos aí são sais!"],
    [38.52, 44.0, "Bem facinho, né? Basta usar a regra de exclusão que é difícil errar."],
    [44.02, 48.58, "Sobre a identificação das substâncias inorgânicas pela fórmula, é isso!"],
    [48.58, 50.62, "Deu pra pegar tudo direitinho?"],
    [50.95, 54.46, "Então bora fazer um quiz rapidinho pra ver o que você aprendeu."],
    [54.46, 56.62, "Clica no botão de quiz ali."]
  ],
  "dialogo1.1": [
    [0.0, 1.92, "Dentro do universo inorgânico,"],
    [1.92, 6.56, "as substâncias são organizadas em grupos de acordo com as suas propriedades."],
    [6.56, 10.84, "No ensino médio, estudamos principalmente quatro grandes grupos:"],
    [10.84, 15.24, "os ácidos, as bases, os sais e os óxidos."],
    [15.66, 19.24, "Como eu já disse, este app vai focar só nas bases."],
    [19.24, 23.0, "Mas… por uma questão puramente didática,"],
    [23.0, 25.6, "quero te mostrar primeiro como diferenciar esses"],
    [25.6, 28.84, "grupos só olhando pra fórmula química, tá bom?!"],
    [29.24, 31.16, "Uma coisa importante antes:"],
    [31.16, 35.52, "essa diferenciação pela fórmula é só um macete pra ajudar a gente."],
    [35.52, 40.4, "Do ponto de vista químico, cada grupo é definido pelo comportamento da substância,"],
    [40.4, 42.75, "como você vai ver mais à frente, ok?"],
    [43.08, 45.4, "Então é isso! Vamos começar?"]
  ],
  "dialogo1.2": [
    [0.0, 5.12, "Pronto! Agora que você já sabe diferenciar as principais substâncias inorgânicas,"],
    [5.12, 9.36, "vamos voltar pro foco do aplicativo: as bases."],
    [9.49, 13.04, "Antigamente, essas substâncias eram chamadas de álcalis,"],
    [13.04, 17.16, "do árabe al-qali, que quer dizer “cinzas de plantas”."],
    [17.16, 21.34, "Era das cinzas que se tirava uma substância usada pra fazer sabão."],
    [21.6, 26.08, "E, no dia a dia, as bases ainda estão por toda parte: no sabão,"],
    [26.08, 31.16, "nos produtos de limpeza, no desentupidor de pia e até no remédio pra azia!"],
    [31.16, 34.48, "Sacou? O nome “base” veio depois,"],
    [34.48, 39.04, "no século 18, com o químico francês Guillaume-François Rouelle."],
    [39.04, 43.88, "Ele chamou de base a substância que, junto com um ácido, forma um sal."],
    [43.88, 47.48, "Ou seja, a base era a “base” do sal!"],
    [47.76, 49.6, "Mas, assim como os ácidos,"],
    [49.6, 54.16, "as bases não podem ser identificadas provando ou pegando com a mão, né?"],
    [54.16, 59.4, "Ainda mais porque algumas são extremamente corrosivas, como a soda cáustica!"],
    [59.58, 61.28, "Por isso, também pra elas,"],
    [61.28, 65.68, "os químicos precisavam de uma definição que não dependesse dos sentidos."],
    [65.68, 68.24, "E uma das mais importantes também foi criada"],
    [68.24, 72.8, "no fim do século 19 pelo químico sueco Svante Arrhenius."],
    [72.8, 77.72, "Ela explica o que é uma base pelo que acontece quando ela é misturada à água."],
    [77.84, 80.36, "Deixa eu te mostrar logo essa definição."]
  ],
  "dialogo1.3A_v2": [
    [0.0, 2.48, "Olha esta outra substância aqui…"],
    [2.48, 4.16, "Também tá sem rótulo."],
    [4.16, 5.68, "Será que é uma base?"],
    [5.68, 7.44, "Só tem um jeito de saber…"],
    [7.44, 9.36, "Pega um pouquinho com a espátula…"],
    [9.36, 11.52, "agora coloca na água…"],
    [11.52, 19.12, "eee… pronto. Agora é só esperar e olhar bem de perto pela lupa mágica eeee…"],
    [19.12, 22.08, "Olha aí… liberou OH⁻!"],
    [22.08, 23.84, "Pouquinho, mas liberou."],
    [23.84, 26.93, "Então essa substância também é uma base."],
    [26.93, 29.24, "Num é bem fácil de identificar?!"],
    [29.26, 36.06, "Só pra você saber: esse é o hidróxido de magnésio, de fórmula Mg(OH)₂."],
    [36.06, 37.42, "Sabe onde ele aparece?"],
    [37.42, 39.98, "No famoso leite de magnésia!"],
    [39.98, 43.42, "O leite de magnésia é esse pó misturado com água."],
    [43.42, 47.1, "Como ele quase não se dissolve, o pó fica espalhado na água,"],
    [47.1, 50.06, "e a mistura fica branquinha, com cara de leite."],
    [50.06, 52.46, "Lembra que liberou pouquinho OH⁻?"],
    [52.46, 57.18, "É por isso! E ele é usado como antiácido, pra aliviar a azia."],
    [57.18, 62.82, "Sabe por quê? A azia é o excesso de ácido no estômago, lembra do ácido clorídrico?"],
    [62.82, 66.58, "A base reage com esse ácido e neutraliza o excesso."],
    [66.58, 68.1, "Simples assim."]
  ],
  "dialogo1.3B1": [
    [0.0, 6.28, "Pronto… Agora, arraste a espátula até a água e solte o pó no béquer."]
  ],
  "quizf-0_v2": [
    [0.0, 2.76, "Certo, vamos ver se você entendeu."],
    [3.01, 6.28, "Questão 1: essa base aqui é?"]
  ],
  "quizf-2_v2": [
    [0.0, 3.96, "Questão 2: qual é a base mais forte?"]
  ],
  "quizf-3_v2": [
    [0.0, 5.24, "Questão 3: toque nos frascos em ordem crescente de força."]
  ],
  "dicaf-1_v2": [
    [0.0, 2.24, "Hum, não é bem isso."],
    [2.24, 7.68, "Lembra da convenção: se o α for perto de 100%, a base é forte;"],
    [7.68, 11.68, "se for bem baixo, menor que 5%, é fraca."],
    [11.68, 13.48, "Olha o α de novo!"]
  ],
  "dicaf-2a_v2": [
    [0.0, 7.08, "Quase! Compara os alfas: quanto maior o grau de dissociação, mais forte é a base."]
  ],
  "dicaf-2b_v2": [
    [0.0, 7.24, "Quase! Repara nas lupas: a base mais forte é a que libera mais OH⁻ na água."]
  ],
  "dicaf-3_v2": [
    [0.0, 2.16, "Opa, a ordem não tá certa."],
    [2.16, 7.44, "Começa pela mais fraca, a que tem o menor α ou menos OH⁻ na lupa,"],
    [7.44, 9.64, "e termina na mais forte."]
  ],
  "dicaf-certa_v2": [
    [0.0, 3.64, "Olha, a resposta certa é essa aqui."]
  ],
  "dialogo1.8n_v2": [
    [0.0, 2.8, "Não, calma. Tem que colocar na água."],
    [2.8, 4.36, "Tenta de novo."]
  ],
  "dialogo1.3Bn": [
    [0.0, 2.96, "Não, pera. Tem que jogar na água, lembra?"]
  ],
  "dialogo1.3B2_v3": [
    [0.0, 2.6, "Isso! Agora, olha aqui…"],
    [3.01, 7.2, "Olha só. Também liberou OH⁻, mas bem pouquinho,"],
    [7.2, 10.48, "porque essa substância quase não se dissolve na água."],
    [10.48, 13.28, "Mesmo assim, ela é uma base de Arrhenius."],
    [13.28, 16.56, "Vou colocar a etiqueta aqui pra você saber que base é essa."],
    [16.56, 22.84, "Olha aí: é o hidróxido de alumínio, de fórmula Al(OH)₃!"],
    [22.9, 27.28, "Ficou claro pra você por que essa substância é uma base?"],
    [27.28, 30.48, "E essa base tem tudo a ver com a nossa região!"],
    [30.48, 33.44, "A bauxita, o minério de onde sai o alumínio,"],
    [33.44, 37.6, "é extraída aqui no Pará, em Paragominas e Oriximiná."],
    [37.6, 41.12, "E ela é formada principalmente por hidróxido de alumínio."],
    [41.12, 45.19, "Ou seja, a latinha de alumínio começa como essa base!"],
    [45.19, 49.82, "E tem mais: ele também ajuda a limpar a água que chega na sua casa."],
    [49.82, 51.4, "Nas estações de tratamento,"],
    [51.4, 56.72, "ele forma uma espécie de gel que agarra a sujeira e leva tudo pro fundo do tanque."],
    [56.72, 58.28, "Bacana, né?!"]
  ],
  "dialogo1.3B": [
    [0.0, 2.96, "Tá, vamo pra só mais um exemplo."],
    [2.96, 6.28, "Olha esta outra substância sem rótulo aqui…"],
    [6.56, 8.38, "Será que é uma base?"],
    [8.38, 11.64, "Só tem um jeito de saber: testando na água."],
    [11.64, 15.43, "Mas, agora, quem vai fazer o teste é você, tá bom?!"],
    [15.43, 16.84, "Vamos lá! Primeiro,"],
    [16.84, 21.88, "arraste a espátula até a substância desconhecida pra pegar um pouco do pó."]
  ],
  "dialogo1.3R_v2": [
    [0.0, 7.08, "Só pra você saber: essa é a soda cáustica, de fórmula NaOH, o hidróxido de sódio."],
    [7.11, 11.08, "Ela é usada em desentupidores de pia e na fabricação de sabão."],
    [11.08, 16.96, "Mas cuidado: ela é extremamente corrosiva e pode causar queimaduras graves na pele!"],
    [16.96, 21.64, "Por isso, sempre se usa luva e óculos de proteção pra manusear."]
  ],
  "dialogo1.2_sem_introdução": [
    [0.0, 4.96, "Pronto. Como você já tá familiarizado com as principais substâncias inorgânicas,"],
    [4.96, 9.08, "vamos direto pro foco do aplicativo: as bases."],
    [9.2, 12.75, "Antigamente, essas substâncias eram chamadas de álcalis,"],
    [12.75, 16.87, "do árabe al-qali, que quer dizer “cinzas de plantas”."],
    [16.87, 21.05, "Era das cinzas que se tirava uma substância usada pra fazer sabão."],
    [21.31, 25.79, "E, no dia a dia, as bases ainda estão por toda parte: no sabão,"],
    [25.79, 30.87, "nos produtos de limpeza, no desentupidor de pia e até no remédio pra azia!"],
    [30.87, 34.19, "Sacou? O nome “base” veio depois,"],
    [34.19, 38.75, "no século 18, com o químico francês Guillaume-François Rouelle."],
    [38.75, 43.59, "Ele chamou de base a substância que, junto com um ácido, forma um sal."],
    [43.59, 47.19, "Ou seja, a base era a “base” do sal!"],
    [47.47, 49.31, "Mas, assim como os ácidos,"],
    [49.31, 53.87, "as bases não podem ser identificadas provando ou pegando com a mão, né?"],
    [53.87, 59.11, "Ainda mais porque algumas são extremamente corrosivas, como a soda cáustica!"],
    [59.29, 60.99, "Por isso, também pra elas,"],
    [60.99, 65.39, "os químicos precisavam de uma definição que não dependesse dos sentidos."],
    [65.39, 67.95, "E uma das mais importantes também foi criada"],
    [67.95, 72.51, "no fim do século 19 pelo químico sueco Svante Arrhenius."],
    [72.51, 77.43, "Ela explica o que é uma base pelo que acontece quando ela é misturada à água."],
    [77.55, 80.07, "Deixa eu te mostrar logo essa definição."]
  ],
  "dialogo1.3_v2": [
    [0.0, 5.12, "Segundo Arrhenius, bases são substâncias que, quando dissolvidas em água,"],
    [5.12, 10.84, "liberam como único ânion o íon OH⁻, chamado de hidróxido."],
    [10.88, 14.76, "Nos livros, você também vai encontrar o nome hidroxila,"],
    [14.76, 19.8, "mas, pela precisão química, vamos usar o nome hidróxido pra esse ânion."],
    [19.82, 22.94, "Ok, parece complicado, mas não é não!"],
    [22.94, 25.18, "Na verdade, é bem simples."],
    [25.18, 28.78, "Vamo pro nosso experimento lúdico pra entender essa definição."],
    [28.78, 33.78, "Tudo que a gente precisa é de um pouco de água, como essa que tá bem aqui no béquer."],
    [34.14, 37.26, "Agora, vamos pegar uma substância como exemplo."],
    [37.26, 43.16, "Essa aqui… Repare que ela não tem rótulo e que, dessa vez, é um sólido."],
    [43.16, 45.5, "Pra saber se ela é uma base de Arrhenius,"],
    [45.5, 49.01, "a gente pega uma porção dela com a espátula, assim…"],
    [49.01, 51.46, "e coloca na água, bem assim."],
    [51.66, 56.94, "Agora, vamos usar a nossa lupa mágica pra ver o que aparece nessa solução…"],
    [56.94, 63.06, "Tá aí… o OH⁻! Então, sim: se liberou OH⁻ em água,"],
    [63.06, 65.74, "a substância é uma base de Arrhenius."],
    [65.74, 70.06, "Bem simples, né? Repare que até tem uns cátions sódio ali no fundo,"],
    [70.06, 73.18, "mas, pra ser base, o cátion é indiferente."],
    [73.18, 78.34, "O importante é que apareça o OH⁻, como é o caso do exemplo aqui."]
  ],
  "dialogo1.4A": [
    [0.0, 3.92, "Com as bases, a gente também pode usar o papel de tornassol."],
    [3.92, 6.24, "Mas agora a versão é outra."],
    [6.24, 8.6, "Este é o papel de tornassol vermelho."],
    [8.6, 10.64, "Basta encostar ele na solução."],
    [10.64, 14.52, "Em contato com uma base, essa versão do tornassol fica azul."],
    [14.52, 16.16, "Quer ver? Testa aí!"],
    [16.16, 19.48, "É só pegar um e soltar na solução básica."]
  ],
  "dialogo1.4B_v2": [
    [0.0, 2.79, "Pronto, olha como ficou azul…"],
    [2.79, 7.16, "O azul aí indica a presença de íons OH⁻ na solução."],
    [7.16, 12.28, "E, se tem OH⁻, pela definição de Arrhenius, a solução é básica, certo?"],
    [12.4, 17.75, "Ah, e tem outro indicador muito usado com as bases: a fenolftaleína."],
    [17.75, 21.36, "Ela é incolor, mas, numa solução básica, muda de cor."],
    [21.36, 26.56, "Quer ver? Leve o conta-gotas até o béquer e aperte a ponta pra pingar na solução."],
    [26.56, 27.8, "Vai lá!"]
  ],
  "dialogo1.4_v3": [
    [0.0, 4.12, "Perfeito! Agora você já sabe como Arrhenius definia as bases"],
    [4.12, 7.64, "através da interação dessas substâncias com a água."],
    [8.09, 13.6, "Mas, assim como nos ácidos, é claro que não dá pra ver os íons OH⁻ numa solução."],
    [13.6, 15.52, "Eles são pequenos demais!"],
    [15.52, 19.96, "Isso aqui é só um recurso didático, pra facilitar o entendimento."],
    [20.19, 23.36, "Então, pra saber se uma solução tem OH⁻,"],
    [23.36, 26.4, "a gente usa aquelas substâncias que mudam de cor."],
    [26.4, 28.85, "Se você já estudou pelo aplicativo de ácidos,"],
    [28.85, 33.24, "vai lembrar deles: são os famosos indicadores ácido-base."],
    [33.24, 38.92, "Eles mudam de cor quando interagem quimicamente com H⁺ ou OH⁻."]
  ],
  "dialogo1.5A1_v2": [
    [0.0, 5.16, "Certo, vamo pro próximo exemplo: a amônia, NH₃."],
    [5.49, 9.28, "Você lembra que a amônia é uma base que não tem OH na fórmula?"],
    [9.28, 11.35, "Agora vamo entender o porquê."],
    [11.35, 16.96, "Quando a gente joga a amônia na água, ela captura um H⁺ de uma molécula de água."],
    [16.96, 21.35, "E ela vira o íon amônio, NH₄⁺."],
    [21.35, 23.96, "E o que sobra da água é justamente…"],
    [23.96, 30.44, "o OH⁻! Então, a equação química desse fenômeno fica assim: NH₃…"],
    [30.44, 34.88, "mais… H₂O… forma… NH₄⁺…"],
    [34.88, 38.72, "mais… OH⁻. Pronto!"],
    [38.72, 44.4, "Liberou OH⁻, então, pela definição de Arrhenius, a amônia também é uma base."],
    [44.4, 50.52, "E repare: aqui a água participa da reação, como na forma moderna dos ácidos."]
  ],
  "dialogo1.5A2_v4": [
    [0.0, 3.28, "Antes de continuar, dois detalhes importantes."],
    [3.28, 8.32, "O primeiro: lembra que, nos ácidos, a gente falava em ionização?"],
    [8.32, 14.2, "É que o ácido é uma molécula, e os íons só se formam quando ele reage com a água."],
    [14.64, 18.8, "Já as bases, salvo exceção, são compostos iônicos."],
    [18.8, 22.96, "Ou seja, as bases puras já são formadas por íons,"],
    [22.96, 26.56, "sempre um cátion e um ânion, presos uns aos outros."],
    [26.56, 30.56, "A água só separa esses íons, o cátion e o ânion."],
    [30.56, 34.0, "Por isso, a gente chama de dissociação iônica."],
    [34.0, 37.52, "A amônia é a exceção: ela é molecular, então,"],
    [37.52, 41.88, "com ela, chama ionização mesmo, conforme veremos daqui a pouco."],
    [42.15, 45.48, "O segundo detalhe você já conhece: numa solução,"],
    [45.48, 51.03, "a quantidade de cargas positivas é sempre igual à de cargas negativas."],
    [51.03, 52.72, "Pra ficar fácil pra você,"],
    [52.72, 57.52, "a carga do cátion é sempre igual à quantidade de OH⁻ que sai."],
    [57.52, 63.92, "Por exemplo, tem um OH⁻ aqui, então a carga do sódio aqui vai ser uma positiva."],
    [63.92, 68.64, "Se tivesse 2 OH⁻, a carga do cátion seria +2."],
    [68.64, 70.26, "E assim por diante."],
    [70.26, 74.7, "Ou seja, a solução sempre deve ser eletricamente neutra."],
    [74.7, 77.9, "A soma das cargas sempre vai ser zero!"],
    [77.9, 81.22, "Lembre-se disso, vai ser importante mais à frente."]
  ],
  "dialogo1.5A_v2": [
    [0.0, 3.28, "Certo, deixa eu te mostrar como se monta essa equação."],
    [3.28, 5.04, "É bem fácil, você vai ver."],
    [5.04, 8.32, "A gente vai usar as mesmas bases de ainda há pouco, tá?"],
    [8.32, 10.72, "Vamos começar pelo NaOH aqui."],
    [10.72, 15.32, "Vamos lá. Na… OH… Dissolve na água…"],
    [15.32, 18.64, "E o resultado é… um cátion e um ânion."],
    [18.64, 21.76, "O ânion a gente já sabe, é o OH⁻."],
    [21.76, 24.96, "O cátion fica sempre na frente, e é positivo."],
    [24.96, 26.96, "Nesse caso, o Na⁺."],
    [26.96, 31.84, "Pronto! É isso! Essa é a equação de dissociação do NaOH."],
    [31.84, 33.4, "Facinho, né?"]
  ],
  "dialogo1.5B_v5": [
    [0.0, 6.55, "Certo, vamo pro segundo exemplo: o hidróxido de magnésio, Mg(OH)₂."],
    [6.6, 9.48, "Lembra dele? É o do leite de magnésia!"],
    [9.57, 12.05, "Como fica a equação de dissociação dele?"],
    [12.05, 15.48, "Vamo ver… Mg(OH)₂…"],
    [15.48, 18.25, "Coloca na água… e libera…"],
    [18.25, 22.37, "hum, pera aí. Repare nesse parêntese com o 2 do lado."],
    [22.37, 25.73, "Ele quer dizer que tem dois grupos OH na fórmula."],
    [25.73, 30.05, "Se os dois saírem, teremos dois OH⁻ liberados, concorda?"],
    [30.05, 35.2, "É isso! Só toma cuidado pra não escrever (OH)₂⁻ no lugar."],
    [35.2, 39.46, "Cada hidróxido sai sozinho, como um OH⁻."],
    [39.46, 43.54, "Então: dois OH aqui, dois OH⁻ aqui."],
    [43.54, 48.98, "Agora, o cátion… O cátion é o metal, que fica do lado esquerdo da fórmula."],
    [48.98, 51.38, "Assim! Falta a carga."],
    [51.38, 55.38, "Lembra do que eu falei antes: a soma das cargas tem que dar zero."],
    [55.38, 61.02, "Se tem dois OH⁻, a carga do cátion tem que ser dois mais, certo?"],
    [61.28, 63.54, "Pronto, tá aí. Ah!"],
    [63.54, 66.54, "Pode ser 2+ ou +2, tá?"],
    [66.54, 69.85, "Ambos significam rigorosamente a mesma coisa."],
    [70.02, 71.5, "Deu pra pegar?!"]
  ],
  "dialogo1.5Cn": [
    [0.0, 7.24, "Quase! Vamos pensar juntos: cada OH⁻ tem uma carga negativa, e aqui são três."],
    [7.24, 9.96, "Lembra que a soma das cargas tem que dar zero?"],
    [9.96, 13.72, "Então, quantas cargas positivas o cátion precisa ter?"],
    [13.72, 15.24, "Tenta de novo!"]
  ],
  "dialogo1.5C_v3": [
    [0.0, 4.28, "Agora, a nossa terceira base: o hidróxido de alumínio,"],
    [4.28, 8.17, "Al(OH)₃, aquele da bauxita, aqui do Pará!"],
    [8.17, 11.48, "Você já pegou o jeito, então vamos direto ao ponto!"],
    [11.48, 14.32, "Al(OH)₃… Coloca na água…"],
    [14.32, 18.02, "e olha o parêntese: agora o número do lado é 3."],
    [18.02, 21.12, "Ou seja, são três grupos OH na base."],
    [21.12, 24.99, "Se os três saírem, teremos três OH⁻, assim!"],
    [24.99, 27.31, "Já o metal forma o cátion, certo?"],
    [27.31, 30.51, "Então fica Al! Agora falta a carga…"],
    [30.51, 32.55, "A gente já sabe que é positiva."],
    [32.55, 34.11, "Mas de quanto?"]
  ],
  "dialogo1.5Cy_v3": [
    [0.08, 3.72, "Perfeito! Parabéns, você entendeu!"]
  ],
  "dialogo1.5_v2": [
    [0.0, 6.0, "Muito bem. Base na água libera íons, e os ânions sempre serão o OH⁻."],
    [6.0, 7.52, "Isso a gente já sabe."],
    [7.52, 11.88, "Agora, precisamos aprender a representar isso numa equação química,"],
    [11.88, 17.16, "que, no caso das bases, a gente chama de equação de dissociação iônica."],
    [17.42, 21.6, "Repare que o nome é diferente do dos ácidos, que era ionização."],
    [21.6, 23.92, "Daqui a pouco eu te explico por quê, tá bom?!"],
    [23.92, 27.52, "E, como nos ácidos, a gente vai usar a forma simplificada,"],
    [27.52, 30.04, "do jeito que Arrhenius escrevia."]
  ],
  "dialogo1_v7": [
    [0.00, 5.12, "Certo, vamo começar nossa aula já abordando uma questão-chave sobre esse assunto:"],
    [5.33, 8.10, "afinal, o que são substâncias inorgânicas?"],
    [9.16, 13.20, "Desde que a química se firmou como ciência, lá pelo fim do século 18,"],
    [13.28, 18.08, "os químicos de todo o mundo já descobriram ou criaram mais de cem milhões"],
    [18.16, 19.55, "de substâncias diferentes!"],
    [20.12, 23.16, "E aqui, no nosso laboratório, você vê algumas delas."],
    [23.36, 27.04, "Mas elas não são nem uma gota nesse oceano de substâncias!"],
    [27.55, 32.48, "Pra facilitar o estudo, esse mundo gigante foi dividido em dois grandes grupos."],
    [32.79, 36.40, "De um lado, as substâncias orgânicas, que, simplificando,"],
    [36.48, 39.20, "são aquelas formadas principalmente por carbono,"],
    [39.28, 43.68, "com átomos ligados em cadeias espantosas, que podem ser enormes!"],
    [44.00, 46.48, "Do outro, as substâncias inorgânicas,"],
    [46.52, 49.60, "que reúnem quase todo o resto da tabela periódica."]
  ],
  "dialogo1.1E_v3": [
    [0.0, 3.56, "Certo, agora vamos juntar tudo num joguinho!"],
    [3.87, 7.6, "Esta aqui é a nossa prateleira de substâncias inorgânicas."],
    [7.6, 11.28, "O jogo é bem simples: vou colocar uns frascos na tela."],
    [11.28, 15.32, "Você olha a fórmula e arrasta cada frasco pra prateleira certa,"],
    [15.32, 17.28, "de acordo com o que aprendeu, tá bom?"],
    [17.28, 19.72, "Aperta em “Jogar” pra começar."]
  ]
};
