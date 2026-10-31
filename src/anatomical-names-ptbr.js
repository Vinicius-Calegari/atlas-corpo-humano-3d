// Nomenclatura anatômica de exibição (pt-BR). Nunca alterar id/base/latin: fazem parte dos identificadores da malha e das referências.
// Mapa revisado para termos híbridos em inglês, espanhol e latim que apareciam como título da estrutura.
const nomesPorBase = Object.freeze({
  "Incus": "Bigorna",
  "Talus": "Tálus",
  "Ulna": "Ulna",
  "Acetabular labrum": "Lábio acetabular",
  "(Opponens digiti minimi muscle of foot)": "Músculo oponente do dedo mínimo do pé",
  "Adductor brevis": "Músculo adutor curto",
  "Adductor longus": "Músculo adutor longo",
  "Adductor magnus": "Músculo adutor magno",
  "Anserine bursa": "Bolsa da pata de ganso",
  "Dorsal parts of lateral intertransversarii lumborum muscles": "Porções dorsais dos músculos intertransversários laterais lombares",
  "Extensor carpi radialis brevis": "Músculo extensor radial curto do carpo",
  "Extensor carpi radialis longus": "Músculo extensor radial longo do carpo",
  "Extensor digiti minimi": "Músculo extensor do dedo mínimo",
  "Extensor digitorum brevis": "Músculo extensor curto dos dedos",
  "Extensor digitorum longus": "Músculo extensor longo dos dedos",
  "Extensor digitorum": "Músculo extensor dos dedos",
  "Extensor hallucis brevis": "Músculo extensor curto do hálux",
  "Extensor hallucis longus": "Músculo extensor longo do hálux",
  "Extensor indicis": "Músculo extensor do indicador",
  "Extensor pollicis brevis": "Músculo extensor curto do polegar",
  "Extensor pollicis longus": "Músculo extensor longo do polegar",
  "Fascia lata": "Fáscia lata",
  "Fibularis brevis muscle": "Músculo fibular curto",
  "Fibularis tertius muscle": "Músculo fibular terceiro",
  "Flexor carpi radialis": "Músculo flexor radial do carpo",
  "Flexor digitorum brevis": "Músculo flexor curto dos dedos",
  "Flexor digitorum longus": "Músculo flexor longo dos dedos",
  "Flexor hallucis longus": "Músculo flexor longo do hálux",
  "Flexor pollicis longus": "Músculo flexor longo do polegar",
  "Gracilis muscle": "Músculo grácil",
  "Interspinales colli muscles": "Músculos interespinais do pescoço",
  "Investing abdominal fascia": "Fáscia de revestimento do abdome",
  "Piriformis fascia": "Fáscia do músculo piriforme",
  "Psoas major": "Músculo psoas maior",
  "Pubo-analis muscle": "Músculo puboanal",
  "Quadratus plantae muscle": "Músculo quadrado plantar",
  "Rotatores": "Músculos rotadores",
  "Semimembranosus bursa": "Bolsa do músculo semimembranoso",
  "Supinator": "Músculo supinador",
  "Ventral parts of lateral intertransversarii lumborum muscles": "Porções ventrais dos músculos intertransversários laterais lombares",
  "Dorsalis pedis artery": "Artéria dorsal do pé",
  "Left atrium": "Átrio esquerdo",
  "Small saphenous vein": "Veia safena menor",
  "Great saphenous vein": "Veia safena magna",
  "Splenic artery": "Artéria esplênica",
  "Bucinator node": "Linfonodo bucinador",
  "Postvesical nodes": "Linfonodos retrovesicais",
  "Pre-aortic nodes": "Linfonodos pré-aórticos",
  "Precaecal nodes": "Linfonodos pré-cecais",
  "Precaval nodes": "Linfonodos pré-cavais",
  "Prepericardial nodes": "Linfonodos pré-pericárdicos",
  "Prevesical nodes": "Linfonodos pré-vesicais",
  "Retro-aortic nodes": "Linfonodos retroaórticos",
  "Retrocaval nodes": "Linfonodos retrocavais",
  "Splenic nodes": "Linfonodos esplênicos",
  "Ampulla of lacrimal canaliculus": "Ampola do canalículo lacrimal",
  "Chorda tympani": "Corda do tímpano",
  "Cuneus": "Cúneo",
  "Falx cerebri": "Foice do cérebro",
  "Flocculus": "Flóculo",
  "Fornix": "Fórnice",
  "Globus pallidus": "Globo pálido",
  "Medulla oblongata": "Bulbo (medula oblonga)",
  "Nucleus proprius": "Núcleo próprio",
  "Pons": "Ponte",
  "Stria medullaris thalami": "Estria medular do tálamo",
  "Stria terminalis": "Estria terminal",
  "Tentorium cerebelli": "Tenda do cerebelo",
  "Thalamus": "Tálamo",
  "Ductus deferens": "Ducto deferente",
  "Glans penis": "Glande do pênis",
  "Testis": "Testículo",
  "Eminentia fossae triangularis": "Eminência da fossa triangular",
  "Anterior notch of auricle": "Incisura anterior da orelha",
  "Intertragic incisure": "Incisura intertrágica",
  "Perionyx": "Perioníquio",
  "Perionyx (foot)": "Perioníquio do pé",
  "Bursa of piriformis muscle": "Bolsa do músculo piriforme",
  "Linea alba": "Linha alba",
  "Culmen": "Cúlmen",
  "Habenula": "Habênula",
  "Precuneus": "Pré-cúneo",
  "Putamen": "Putâmen",
  "Antitragus": "Antítrago",
  "Tragus": "Trago",
  "Vertebra T10": "Vértebra T10",
  "Vertebra T11": "Vértebra T11"
});

const normalizeDisplayName = name => String(name)
  .replace(/\bBursa\b/g, 'Bolsa')
  .replace(/\bFascia\b/g, 'Fáscia')
  .replace(/\bmusculo\b/g, 'músculo');

export function localizeAnatomicalParts(parts) {
  for (const part of parts) {
    const novoNome = nomesPorBase[part.base];
    if (novoNome) {
      const side = part.name.match(/ — lado (esquerdo|direito)$/)?.[1]
        || (/\.l$|_L$/.test(part.id) ? 'esquerdo' : /\.r$|_R$/.test(part.id) ? 'direito' : null);
      part.name = novoNome + (side ? ' — lado ' + side : '');
    }
    part.name = normalizeDisplayName(part.name);
  }
  return parts;
}

export const nomesCorrigidosPtBr = nomesPorBase;
