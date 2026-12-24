import { readFileSync, writeFileSync } from 'node:fs';
const [, , file, name] = process.argv;
const cut = {
  answer: ["  answer(ownerId", "      .where('ownerId', '=', ownerId)\n"],
  getRules: ["  getRules(ownerId", "      .where('creation_rule.ownerId', '=', ownerId)\n"],
  getPerson: ["  getPerson(ownerId", "      .where('person.ownerId', '=', ownerId)\n"],
}[name];
const text = readFileSync(file, 'utf8');
const at = text.indexOf(cut[1], text.indexOf(cut[0]));
if (at === -1) throw new Error('nothing to remove');
writeFileSync(file, text.slice(0, at) + text.slice(at + cut[1].length));
