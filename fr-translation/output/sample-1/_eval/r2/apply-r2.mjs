// Applies the accepted round-2 evaluator fixes to fr.rev.json (same keys, same order).
// Each edit is an exact substring replacement inside one value; a missing anchor aborts the run.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const batchDir = path.join(here, '..', '..');

const EDITS = {
  'attraction-jabal-al-qarah': [
    ['fm.answer', 'Colline tabulaire à l’est d’Al-Hofuf, dans l’oasis d’Al-Ahsa, le Jabal Al-Qarah appartient au site UNESCO. Ses 12 grottes restent vers 20 °C', 'Le Jabal Al-Qarah, colline tabulaire dans l’oasis d’Al-Ahsa, à l’est d’Al-Hofuf, appartient au site UNESCO. Ses 12 grottes gardent environ 20 °C'],
    // 155-char limit: the description keeps the name and the oasis; « à l’est d’Al-Hofuf » stays in the answer and fm.area.
    ['fm.description', 'Colline tabulaire à l’est d’Al-Hofuf, dans l’oasis d’Al-Ahsa.', 'Le Jabal Al-Qarah, colline tabulaire dans l’oasis d’Al-Ahsa.'],
    ['fm.practical.0.value', 'horaires parfois prolongés', 'horaires pouvant être prolongés'],
    ['fm.practical.1.value', 'vendu par l’intermédiaire de', 'vendu via'],
    ['fm.practical.2.label', 'Convient pour', 'Adapté à'],
    ['fm.faq.0.a', 'avec des horaires parfois prolongés', 'avec des horaires pouvant être prolongés'],
    ['fm.faq.1.a', 'vendus par l’intermédiaire de', 'vendus via'],
    ['body.p03', 'D’après la presse de 2020,', 'Selon une couverture médiatique de 2020,'],
    ['body.p06', 'certaines grottes servent d’ateliers à des potiers traditionnels', 'certaines grottes abritent les ateliers de potiers traditionnels'],
    ['body.p06', 'et le secteur de la montagne a été équipé', 'et le site a été équipé'],
    ['body.p08', 'grâce au climat de ses grottes', 'grâce au microclimat de ses grottes'],
    ['body.p10', 'la page Accès et déplacements', 'la page « Accès et déplacements »'],
    ['body.p12', 'La montagne est ouverte tous les jours, de 8 h à 23 h (horaires parfois prolongés', 'Le site est ouvert tous les jours, de 8 h à 23 h (horaires pouvant être prolongés'],
    ['body.p12', 'L’entrée coûte 50 SAR par adulte', 'L’entrée coûte 50 riyals saoudiens (SAR) par adulte'],
    ['body.p12', 'vendu par l’intermédiaire de', 'vendu via'],
    ['body.p14', 'Un chercheur spécialiste des grottes prévient que certains de leurs passages sont difficiles et nécessitent la présence d’experts ou d’habitants des environs, et le journal Al-Yaum conseille', 'Un spéléologue prévient que certains passages des grottes sont difficiles et nécessitent la présence d’experts ou d’habitants des environs. De son côté, le journal Al-Yaum conseille'],
    ['body.p14', 'lisez le guide de visite des grottes du Jabal Al-Qarah ; pour l’intégrer à un circuit plus large, consultez l’article « 48 heures à Al-Ahsa »', 'lisez « Guide de visite des grottes du Jabal Al-Qarah » ; pour inclure les grottes dans un circuit plus large, consultez « 48 heures à Al-Ahsa »'],
  ],
  'blog-worth-visiting': [
    ['fm.faq.0.a', 'le cœur patrimonial d’Al-Hofuf le premier jour, la nature et l’eau de l’oasis puis le littoral le second.', 'le premier pour le cœur patrimonial d’Al-Hofuf, le second pour la nature, l’eau et le littoral de l’oasis.'],
    ['fm.faq.1.a', 'en un itinéraire que vous pouvez ouvrir dans Google Maps', 'en un itinéraire prêt à être ouvert dans Google Maps'],
    ['body.01.p', 'et pour ce qu’aucune autre destination', 'et pour des atouts qu’aucune autre destination'],
    ['body.04.p', 'regardez les palmiers s’étendre sous vos pieds', 'regardez les palmiers s’étendre en contrebas'],
    ['body.06.p', 'le fort qui réunit la mosquée, les casernes et les tours', 'le fort qui réunit une mosquée, des casernes et des tours'],
    ['body.07.p', '**Un artisanat vivant, pas une reconstitution.**', '**Un artisanat vivant, pas une mise en scène.**'],
    ['body.07.p', 'atelier de poterie traditionnel au pied du Jabal Al-Qarah, la famille Al-Gharash tourne toujours l’argile dans l’une des maisons de poterie les plus connues du royaume.', 'atelier de poterie traditionnel au pied du Jabal Al-Qarah et l’un des plus connus du royaume, la famille Al-Gharash tourne toujours l’argile.'],
    ['body.14.li', 'réservez les étapes en plein air au matin et au coucher du soleil, et le souk au soir.', 'réservez les étapes en plein air pour le matin et le coucher du soleil, et le souk pour le soir.'],
    ['body.16.li', 'font le tour de la cuisine locale', 'font le tour de la gastronomie locale'],
  ],
  'guide-food': [
    ['FoodView.heroSum', 'transmis de génération en génération, des plats populaires comme le harees et le mufallaq jusqu’au pain aux dattes d’Al-Ahsa.', 'transmis de génération en génération, du harees et du mufallaq, plats populaires de la région, jusqu’au pain aux dattes d’Al-Ahsa.'],
    ['FoodView.dineCta', 'Parcourez les restaurants et cafés', 'Consultez le guide des restaurants et cafés'],
    ['FoodView.seoTitle', '8 plats,', '8 spécialités,'],
    ['dishes.mufallaq.pre', 'Un plat consistant qui', 'Un plat riche qui'],
    ['dishes.balaleet.alt', 'Vermicelles de balaleet grillés sur un feu de bois', 'Vermicelles de balaleet que l’on fait dorer sur un feu de bois'],
    ['dishes.date-asida.alt', 'Assiette d’asida aux dattes au creux central rempli de sirop de dattes, avec des dattes et une dallah, cafetière arabe', 'Assiette d’asida aux dattes, son creux central rempli de sirop de dattes, avec des dattes et une dallah (cafetière arabe)'],
    ['dishes.date-asida.pre', 'Les dattes d’Al-Ahsa fondent', 'Les dattes d’Al-Ahsa elles-mêmes fondent'],
    ['dishes.sago.pre', 'De petites perles cuites à l’eau et sucrées, qui fondent', 'De petites perles cuites à l’eau et au sucre, qui fondent'],
    ['dishes.date-bread.pre', 'Un pain local pétri avec de la pâte de dattes ou fourré de cette pâte, puis', 'Un pain local pétri ou fourré à la pâte de dattes, puis'],
  ],
  'functional-report-404': [
    ['ReportView.lead', 'signalez-le-nous et nous l’examinerons.', 'signalez-le-nous et nous vérifierons.'],
    ['ReportView.emailPh', 'name@example.com', 'nom@example.com'],
    ['ReportView.note', 'et rien de son contenu n’est publié.', 'et aucun élément n’en est rendu public.'],
  ],
  home: [
    ['HOME_COPY.qarah.times.1', 'Matinée', 'Milieu de matinée'],
    ['HOME_COPY.memory.lead', 'et des souks fréquentés par des générations successives.', 'et des souks où se sont succédé les générations.'],
    ['ui:home.hero.eyebrow', 'Patrimoine mondial de l’UNESCO · 2018', 'Site du patrimoine mondial · UNESCO 2018'],
    ['ui:home.feat.lead', 'D’une montagne parsemée de grottes', 'D’une montagne percée de grottes'],
    ['ui:home.route.s2.d', 'Des allées chargées de parfums et de cuivres,', 'Des allées où se mêlent parfums et cuivres,'],
  ],
};

let n = 0;
for (const [page, edits] of Object.entries(EDITS)) {
  const file = path.join(batchDir, page, 'fr.rev.json');
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const keysBefore = Object.keys(data).join('\n');
  for (const [key, from, to] of edits) {
    if (!(key in data)) throw new Error(`${page}: missing key ${key}`);
    const v = data[key];
    if (v.includes(to) && !v.includes(from)) continue; // already applied
    const at = v.indexOf(from);
    if (at < 0 || v.indexOf(from, at + 1) >= 0) throw new Error(`${page} ${key}: anchor not found once: ${from}`);
    data[key] = v.slice(0, at) + to + v.slice(at + from.length);
    n++;
  }
  if (Object.keys(data).join('\n') !== keysBefore) throw new Error(`${page}: key order changed`);
  writeFileSync(file, JSON.stringify(data, null, 2) + '\n', 'utf8');
}
console.log(`applied ${n} edits`);
