import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {localizeAnatomicalParts, nomesCorrigidosPtBr} from '../src/anatomical-names-ptbr.js';
import {createAnatomySearch} from '../src/anatomy-search.js';

const read = async file => JSON.parse(await fs.readFile(new URL('../src/' + file, import.meta.url), 'utf8'));
const sourceMale = await read('parts.json');
const femaleData = await read('female.json');
const femaleSupplement = await read('female-supplement.json');
const femaleSource = [...femaleData.parts, ...femaleSupplement.parts];

const male = structuredClone(sourceMale);
const female = structuredClone(femaleSource);
localizeAnatomicalParts(male);
localizeAnatomicalParts(female);

assert.equal(male.length, 3083, 'Inventário masculino alterado');
assert.equal(female.length, 267, 'Inventário feminino alterado');
assert.equal(Object.keys(nomesCorrigidosPtBr).length, 87, 'Mapa de revisão mudou sem atualizar o teste');
const norm = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const forbidden = /\b(?:investiente|del abdomen|gauche|brevis|longus|digitorum|hallucis|pollicis|minimi|carpi|supinator|rotatores|thalami|cerebelli|cerebri|fibularis|dorsalis|lienales|postcavales|praecaecales|nodi|perionyx|muscle|adductor|opponens|interspinales|ductus|testis|glans penis|atrium|labrum|bucinator)\b/i;
let corrected = 0;
for (const [source, translated] of [[sourceMale, male], [femaleSource, female]]) {
  for (let i = 0; i < source.length; i++) {
    const original = source[i], shown = translated[i];
    assert.equal(shown.id, original.id, original.id + ': ID da malha mudou');
    assert.equal(shown.base, original.base, original.id + ': nome da fonte mudou');
    assert.equal(shown.latin, original.latin, original.id + ': nome científico mudou');
    assert(shown.name && !forbidden.test(shown.name), original.id + ': termo estrangeiro no título: ' + shown.name);
    if (shown.name !== original.name) corrected++;
  }
}
assert(corrected >= 170, 'Dezenas de nomes não foram revisados; conferir o dicionário');
const byId = new Map(male.map(part => [part.id, part]));
assert.equal(byId.get('Investing abdominal fascia.l')?.name, 'Fáscia de revestimento do abdome — lado esquerdo');
assert.equal(byId.get('Investing abdominal fascia.r')?.name, 'Fáscia de revestimento do abdome — lado direito');
assert.equal(byId.get('Chorda tympani.l')?.name, 'Corda do tímpano — lado esquerdo');
assert.equal(byId.get('Incus.l')?.name, 'Bigorna — lado esquerdo');
assert.equal(byId.get('Precuneus.l')?.name, 'Pré-cúneo — lado esquerdo');
assert.equal(byId.get('Vertebra T10')?.name, 'Vértebra T10');
assert.equal(byId.get('Testis.l')?.name, 'Testículo — lado esquerdo');
const search = createAnatomySearch(male);
const result = search('fascia revestimento abdome');
assert(result.slice(0,6).some(x => x.part.id.startsWith('Investing abdominal fascia')),
  'Busca não encontra a fáscia em português brasileiro');
assert(search('extensor radial curto').some(x => x.part.base === 'Extensor carpi radialis brevis'),
  'Busca não encontra o músculo pelo nome traduzido');
assert(search('incus').some(x => x.part.base === 'Incus'),
  'Busca por termo científico da fonte precisa continuar funcionando');
console.log('Atlas pt-BR: ' + corrected + ' títulos de estruturas corrigidos; 3.083 + 267 IDs e termos científicos preservados.');
console.log('Busca pt-BR e busca por nomenclatura original verificadas.');
