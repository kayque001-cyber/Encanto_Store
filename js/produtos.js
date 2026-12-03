/* =====================================================================
   PRODUTOS – organizado por categoria
   Para adicionar um produto: ache o bloco da categoria, copie uma linha,
   mude id (nunca repetir), codigo e img. A lista final está no fim do arquivo.
   ===================================================================== */


/* ===== 1. CONFIGURAÇÃO DA LOJA ===== */
const CONFIG = {
  loja: "Encanto Store",                          // nome na navbar
  titulo: "Encanto Store – Peças que Encantam",     // título da aba do navegador
  frase: "Peças lindas que fazem a diferença no seu dia.",    // frase de destaque no cabeçalho
  whatsapp: "5521982441637"   // 55 (Brasil) + 21 (DDD) + número
};


/* ===== 2. CATEGORIAS (a ordem aqui é a ordem das abas no site) ===== */
const CATEGORIAS = ["Chinelos/Farm", "Tamanco", "LV", "Cereja Charm", "Channel", "Crocs", "Relógios"];
const ICONES = { "Chinelos/Farm": "🩴", "Tamanco": "👡", "LV": "👡", "Cereja Charm": "🍒", "Channel": "👡", "Crocs": "👟", "Relógios": "⌚" };


/* ===== 3. FAIXAS DE TAMANHO ===== */
const TAMANHOS_CHINELO = ["35-36", "37-38", "39-40"];
const TAMANHOS_TAMANCO = ["33-34", "35-36", "37-38", "39-40"];
const TAMANHOS_LV = ["34-35", "36-37", "38-39"];


/* =====================================================================
   4. PRODUTOS POR CATEGORIA
   (cada bloco: detalhes da categoria + a lista de produtos dela)
   ===================================================================== */

/* ---------- CHINELOS/FARM ---------- */
const DETALHES_FARM = [
  "Estampas autênticas, tendências e com alta procura no mercado",
  "Sola alta e colorida",
  "Solas 100% em micro expandido, coloridas combinando estampa + correia + cabedal",
  "Estamparia em transfer digital, com cores vivas e vibrantes",
  "Enfeite em ABS resinado"
];
const FARM = [
  { id: 1, codigo: "Farm 1", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm1.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 2, codigo: "Farm 2", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm2.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 3, codigo: "Farm 3", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm3.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 4, codigo: "Farm 4", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm4.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 5, codigo: "Farm 5", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm5.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 6, codigo: "Farm 6", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm6.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 7, codigo: "Farm 7", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm7.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 8, codigo: "Farm 8", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm8.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 9, codigo: "Farm 9", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm9.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 10, codigo: "Farm 10", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm10.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 11, codigo: "Farm 11", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm11.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 12, codigo: "Farm 12", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm12.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 13, codigo: "Farm 13", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm13.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 14, codigo: "Farm 14", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm14.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 15, codigo: "Farm 15", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm15.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 16, codigo: "Farm 16", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm16.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 17, codigo: "Farm 17", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm17.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 18, codigo: "Farm 18", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm18.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 19, codigo: "Farm 19", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm19.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 20, codigo: "Farm 20", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm20.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 21, codigo: "Farm 21", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm21.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 22, codigo: "Farm 22", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm22.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 23, codigo: "Farm 23", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm23.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 24, codigo: "Farm 24", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm24.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
  { id: 25, codigo: "Farm 25", nome: "Havaianas Farm Top Color", preco: 35.00, categoria: "Chinelos/Farm", img: "img/fotos/chinelos/farm25.jpeg", tamanhos: TAMANHOS_CHINELO, detalhes: DETALHES_FARM },
];


/* ---------- TAMANCO (Jelly Gummy e Geise) ---------- */
const DETALHES_TAMANCO = [
  "Na caixinha unitária",
  "Em PVC Translúcido",
  "Leve e confortável",
  "Salto de 2,5 cm",
  "Bico quadrado",
  "Solado flexível"
];
const DETALHES_TAMANCOGEISE = [
  "100%EVA",
  "Leve e Confortável",
  "Estiloso, Moderno e Sofisticado",
  "Alta tendência no mercado"
];
const TAMANCOS = [
  { id: 26, codigo: "Tamanco 1", nome: "Tamanco Jelly Gummy", preco: 75.00, categoria: "Tamanco", img: "img/fotos/chinelos/tamanco1.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCO },
  { id: 27, codigo: "Tamanco 2", nome: "Tamanco Jelly Gummy", preco: 75.00, categoria: "Tamanco", img: "img/fotos/chinelos/tamanco2.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCO },
  { id: 28, codigo: "Tamanco 3", nome: "Tamanco Jelly Gummy", preco: 75.00, categoria: "Tamanco", img: "img/fotos/chinelos/tamanco3.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCO },
  { id: 29, codigo: "Tamanco 4", nome: "TAMANCO GEISE", preco: 75.00, categoria: "Tamanco", img: "img/fotos/chinelos/tamancogeise1.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCOGEISE },
  { id: 30, codigo: "Tamanco 5", nome: "TAMANCO GEISE", preco: 75.00, categoria: "Tamanco", img: "img/fotos/chinelos/tamancogeise2.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCOGEISE },
  { id: 31, codigo: "Tamanco 6", nome: "TAMANCO GEISE", preco: 75.00, categoria: "Tamanco", img: "img/fotos/chinelos/tamancogeise3.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCOGEISE },
];


/* ---------- LV ---------- */
const LV = [
  { id: 35, codigo: "LV 1", nome: "LV", preco: 77.00, categoria: "LV", img: "img/fotos/chinelos/lvperfeito1.jpeg", tamanhos: TAMANHOS_LV, detalhes: DETALHES_TAMANCOGEISE },
  { id: 36, codigo: "LV 2", nome: "LV", preco: 77.00, categoria: "LV", img: "img/fotos/chinelos/lvperfeito2.jpeg", tamanhos: TAMANHOS_LV, detalhes: DETALHES_TAMANCOGEISE },
];


/* ---------- CEREJA CHARM ---------- */
const DETALHES_CerejaCharm = [
  "100% EVA",
  "Pingentes dourados",
  "Super leve e macio",
  "Design moderno e delicado",
  "Qualidade premium"
];
const CEREJA = [
  { id: 37, codigo: "Cereja 1", nome: "Cereja Charm", preco: 80.00, categoria: "Cereja Charm", img: "img/fotos/chinelos/cereja1.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CerejaCharm },
  { id: 38, codigo: "Cereja 2", nome: "Cereja Charm", preco: 80.00, categoria: "Cereja Charm", img: "img/fotos/chinelos/cereja2.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CerejaCharm },
  { id: 39, codigo: "Cereja 3", nome: "Cereja Charm", preco: 80.00, categoria: "Cereja Charm", img: "img/fotos/chinelos/cereja3.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CerejaCharm },
];


/* ---------- CHANNEL ---------- */
const CHANNEL = [
  { id: 32, codigo: "Channel 1", nome: "Slide Channel", preco: 80.00, categoria: "Channel", img: "img/fotos/chinelos/slidechannel.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCOGEISE },
  { id: 33, codigo: "Channel 2", nome: "Slide Channel", preco: 80.00, categoria: "Channel", img: "img/fotos/chinelos/slidechannel2.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCOGEISE },
  { id: 34, codigo: "Channel 3", nome: "Slide Channel", preco: 80.00, categoria: "Channel", img: "img/fotos/chinelos/slidechannel3.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_TAMANCOGEISE },
];


/* ---------- CROCS ---------- */
const DETALHES_CROCS = [
  "100% EVA",
  "Confortável, com qualidade nuvem",
  "Ortopédico",
  "Acompanha botons de metal",
  "Botons enviados de acordo com o estoque disponível",
  "Os botons podem variar e nem sempre são iguais aos da foto"
];
const CROCS = [
  { id: 74, codigo: "CROCS 1", nome: "Crocs", preco: 60.00, categoria: "Crocs", img: "img/fotos/chinelos/crocs1.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CROCS },
  { id: 75, codigo: "CROCS 2", nome: "Crocs", preco: 60.00, categoria: "Crocs", img: "img/fotos/chinelos/crocs2.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CROCS },
  { id: 76, codigo: "CROCS 3", nome: "Crocs", preco: 60.00, categoria: "Crocs", img: "img/fotos/chinelos/crocs3.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CROCS },
  { id: 77, codigo: "CROCS 4", nome: "Crocs", preco: 60.00, categoria: "Crocs", img: "img/fotos/chinelos/crocs4.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CROCS },
  { id: 78, codigo: "CROCS 5", nome: "Crocs", preco: 60.00, categoria: "Crocs", img: "img/fotos/chinelos/crocs5.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CROCS },
  { id: 79, codigo: "CROCS 6", nome: "Crocs", preco: 60.00, categoria: "Crocs", img: "img/fotos/chinelos/crocs6.jpeg", tamanhos: TAMANHOS_TAMANCO, detalhes: DETALHES_CROCS },
];


/* ---------- RELÓGIOS ---------- */
const DETALHES_DOLUCK_CRAVEJADO = ["Modelo caixa redonda", "Analógico", "Cravejado", "Feminino", "Pulseira de metal", "Lançamento", "Não é à prova d'água"];
const DETALHES_DOLUCK_OVAL = ["Modelo oval", "Pulseira de couro", "Ajustável", "Feminino", "Lançamento", "Não é à prova d'água"];
const DETALHES_DOLUCK_ELASTICO = ["Pulseira elástica (modelo molinha)", "Ajustável", "Feminino", "Lançamento", "Não é à prova d'água"];
const DETALHES_PALLYJANE_QUADRADO = ["Modelo quadrado", "Analógico", "Todo de metal", "Fecho duplo", "Feminino", "Estiloso", "À prova d'água"];
const DETALHES_PALLYJANE_MINI = ["Modelo quadrado pequeno", "Analógico", "Feminino", "Pulseira de metal", "À prova d'água"];
const DETALHES_PALLYJANE_NAUTICO = ["Cravejado", "Feminino", "Lançamento", "À prova d'água"];
const DETALHES_REMOSU = ["Design oval, super delicado e elegante", "Mostrador com números romanos", "Caixa em formato exclusivo, visual refinado", "Movimento quartzo, preciso e confiável", "Pulseira estilo bracelete, confortável"];

const RELOGIOS = [
  /* DOLUCK Cravejado */
  { id: 40, codigo: "Rel 1", nome: "DOLUCK Cravejado", preco: 45.00, categoria: "Relógios", img: "img/relogios/DOLUCK1.jpeg", detalhes: DETALHES_DOLUCK_CRAVEJADO },
  { id: 41, codigo: "Rel 2", nome: "DOLUCK Cravejado", preco: 45.00, categoria: "Relógios", img: "img/relogios/DOLUCK2.jpeg", detalhes: DETALHES_DOLUCK_CRAVEJADO },
  /* DOLUCK Oval */
  { id: 42, codigo: "Rel 3", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval1.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  { id: 43, codigo: "Rel 4", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval2.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  { id: 44, codigo: "Rel 5", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval3.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  { id: 45, codigo: "Rel 6", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval4.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  { id: 46, codigo: "Rel 7", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval5.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  { id: 47, codigo: "Rel 8", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval6.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  { id: 48, codigo: "Rel 9", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval7.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  { id: 49, codigo: "Rel 10", nome: "DOLUCK Oval", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckoval8.jpeg", detalhes: DETALHES_DOLUCK_OVAL },
  /* DOLUCK Elástico */
  { id: 50, codigo: "Rel 11", nome: "DOLUCK Elástico", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckelastico1.jpeg", detalhes: DETALHES_DOLUCK_ELASTICO },
  { id: 51, codigo: "Rel 12", nome: "DOLUCK Elástico", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckelastico2.jpeg", detalhes: DETALHES_DOLUCK_ELASTICO },
  { id: 52, codigo: "Rel 13", nome: "DOLUCK Elástico", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckelastico3.jpeg", detalhes: DETALHES_DOLUCK_ELASTICO },
  { id: 53, codigo: "Rel 14", nome: "DOLUCK Elástico", preco: 45.00, categoria: "Relógios", img: "img/relogios/doluckelastico4.jpeg", detalhes: DETALHES_DOLUCK_ELASTICO },
  /* PALLYJANE Feminino Quadrado */
  { id: 54, codigo: "Rel 15", nome: "PALLYJANE Feminino Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadrado1.jpeg", detalhes: DETALHES_PALLYJANE_QUADRADO },
  { id: 55, codigo: "Rel 16", nome: "PALLYJANE Feminino Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadrado2.jpeg", detalhes: DETALHES_PALLYJANE_QUADRADO },
  { id: 56, codigo: "Rel 17", nome: "PALLYJANE Feminino Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadrado3.jpeg", detalhes: DETALHES_PALLYJANE_QUADRADO },
  { id: 57, codigo: "Rel 18", nome: "PALLYJANE Feminino Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadrado4.jpeg", detalhes: DETALHES_PALLYJANE_QUADRADO },
  { id: 58, codigo: "Rel 19", nome: "PALLYJANE Feminino Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadrado5.jpeg", detalhes: DETALHES_PALLYJANE_QUADRADO },
  { id: 59, codigo: "Rel 20", nome: "PALLYJANE Feminino Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadrado6.jpeg", detalhes: DETALHES_PALLYJANE_QUADRADO },
  /* PALLYJANE Mini Quadrado */
  { id: 60, codigo: "Rel 21", nome: "PALLYJANE Mini Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadradomini1.jpeg", detalhes: DETALHES_PALLYJANE_MINI },
  { id: 61, codigo: "Rel 22", nome: "PALLYJANE Mini Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadradomini2.jpeg", detalhes: DETALHES_PALLYJANE_MINI },
  { id: 62, codigo: "Rel 23", nome: "PALLYJANE Mini Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadradomini3.jpeg", detalhes: DETALHES_PALLYJANE_MINI },
  { id: 63, codigo: "Rel 24", nome: "PALLYJANE Mini Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadradomini4.jpeg", detalhes: DETALHES_PALLYJANE_MINI },
  { id: 64, codigo: "Rel 25", nome: "PALLYJANE Mini Quadrado", preco: 50.00, categoria: "Relógios", img: "img/relogios/janequadradomini5.jpeg", detalhes: DETALHES_PALLYJANE_MINI },
  /* PALLYJANE Cravejado Náutico */
  { id: 65, codigo: "Rel 26", nome: "PALLYJANE Cravejado Náutico", preco: 50.00, categoria: "Relógios", img: "img/relogios/janenautico1.jpeg", detalhes: DETALHES_PALLYJANE_NAUTICO },
  { id: 66, codigo: "Rel 27", nome: "PALLYJANE Cravejado Náutico", preco: 50.00, categoria: "Relógios", img: "img/relogios/janenautico2.jpeg", detalhes: DETALHES_PALLYJANE_NAUTICO },
  { id: 67, codigo: "Rel 28", nome: "PALLYJANE Cravejado Náutico", preco: 50.00, categoria: "Relógios", img: "img/relogios/janenautico3.jpeg", detalhes: DETALHES_PALLYJANE_NAUTICO },
  /* >>> As linhas dos relógios Casio (ids 68 a 73) e os DETALHES_ delas ficam por sua conta:
         se quiser mantê-las, copie do seu arquivo atual para cá <<< */
];


/* =====================================================================
   5. LISTA FINAL (junta tudo; a ordem aqui é a ordem em "Todos")
   ===================================================================== */
const PRODUTOS = [
  ...FARM,
  ...TAMANCOS,
  ...LV,
  ...CEREJA,
  ...CHANNEL,
  ...CROCS,
  ...RELOGIOS
];