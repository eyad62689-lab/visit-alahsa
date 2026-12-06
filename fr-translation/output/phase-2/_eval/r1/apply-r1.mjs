// Applies the accepted round-1 evaluator fixes for batch phase-2 to fr.rev.json (same keys, same order).
// Each edit is an exact substring replacement inside one value; a missing anchor aborts the run before any write.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const batchDir = path.join(here, '..', '..');

const EDITS = {
  'ui-shell': [
    ['ui:list.lead', 'golfe Arabique. Choisissez une catégorie', 'golfe Arabique : choisissez une catégorie'],
    ['oasis-facts:OASIS_FACTS.fruitsStatsSrc', 'Selon le record enregistré par le Guinness World Records', 'Selon l’homologation du Guinness World Records'],
  ],
  about: [
    ['about:seoDesc', 'Guide touristique numérique d’Al-Ahsa, Visit Al-Ahsa est une initiative indépendante, non gouvernementale, qui ne représente aucune autorité officielle.', 'Visit Al-Ahsa, initiative indépendante, non gouvernementale et sans mandat officiel : guide numérique d’Al-Ahsa. Vérification, rubriques, langues, contact.'],
    ['about:sections.0.h', 'Ce qu’est cette initiative', 'Présentation de l’initiative'],
    ['about:sections.0.ps.1', 'Les sources officielles sont citées, avec un lien, là où le site s’appuie sur elles ; pour toute visite, le dernier mot revient aux annonces de l’organisateur lui-même.', 'Les sources officielles sur lesquelles le site s’appuie sont citées, avec un lien ; pour toute visite, les annonces de l’organisateur lui-même font foi.'],
    ['about:sections.1.h', 'Comment nous vérifions', 'Comment nous vérifions les informations'],
    ['about:sections.1.list.0', 'reste automatiquement masqué sur la page jusqu’à sa confirmation.', 'reste automatiquement masqué sur la page tant que ce n’est pas le cas.'],
    ['about:sections.1.list.1', 'on indique la saison, sans deviner la date.', 'on indique la saison, sans hasarder de date.'],
    ['about:sections.1.list.2', 'sont désignés par le nom que l’établissement se donne lui-même sur Google Maps', 'sont désignés par le nom qu’ils se donnent eux-mêmes sur Google Maps'],
    ['about:sections.1.list.3', 'et chaque fait garde un seul et même chiffre sur l’ensemble du site.', 'et à chaque fait correspond un seul chiffre sur l’ensemble du site.'],
    ['about:sections.2.ps.0', 'après avoir réussi une relecture linguistique assortie d’un seuil de validation', 'après avoir atteint le seuil de validation d’une relecture linguistique'],
    ['about:sections.4.ps.0', 'Le contenu est protégé par les droits d’auteur de Visit Al-Ahsa.', 'Le contenu de Visit Al-Ahsa est protégé par le droit d’auteur.'],
    ['about:sections.4.ps.0', 'qui servent un visiteur réel', 'qui sont au service d’un visiteur réel'],
    ['about:sections.4.ps.0', 'et le fichier llms.txt leur est destiné.', 'et le fichier llms.txt est mis à leur disposition.'],
  ],
  'legal-a': [
    ['legalview:closing.0', 'la validité et l’effet des autres dispositions n’en sont pas affectés.', 'les autres dispositions conservent leur validité et leur effet.'],
    ['legalview:contactPre', 'pour exercer vos droits sur vos données personnelles', 'pour exercer vos droits relatifs à vos données personnelles'],
    ['legalview:SEO_DESC', 'Politiques et conditions légales de Visit Al-Ahsa : confidentialité, utilisation, non-responsabilité, cookies, propriété intellectuelle et liens externes.', 'Visit Al-Ahsa : politique de confidentialité, conditions d’utilisation, clause de non-responsabilité, cookies, propriété intellectuelle et liens externes.'],
    ['legal:sec-0.subs.0.list.0', 'l’adresse de protocole Internet (IP)', 'l’adresse IP (protocole Internet)'],
    ['legal:sec-0.subs.0.list.0', 'ainsi que la source d’accès au site.', 'ainsi que la source du trafic vers le site.'],
    ['legal:sec-0.subs.1.list.1', 'à des fins de développement continu.', 'à des fins d’amélioration continue.'],
    ['legal:sec-1.subs.2.list.2', 'Citer le contenu de façon limitée à des fins', 'Citer des extraits limités du contenu à des fins'],
    ['legal:sec-1.subs.2.list.2', 'en l’attribuant clairement au site.', 'en les attribuant clairement au site.'],
    ['legal:sec-1.subs.3.before.0', 'il vous est interdit de vous livrer à l’un des actes suivants :', 'il vous est interdit de :'],
    ['legal:sec-1.subs.3.list.3', 'dans les limites de ce qu’il autorise.', 'dans les limites qu’il fixe.'],
    ['legal:sec-2.subs.0.before.0', 'les tarifs d’entrée et des services', 'les tarifs d’entrée et ceux des services'],
    ['legal:sec-2.subs.0.before.0', 'ou des exploitants des lieux et des événements avant', 'ou des exploitants des lieux et des organisateurs des événements avant'],
    ['legal:sec-2.subs.1.before.0', 'Ni le site Visit Al-Ahsa ni les personnes qui le gèrent n’assument aucune responsabilité', 'Le site Visit Al-Ahsa et les personnes qui le gèrent n’assument aucune responsabilité'],
    ['legal:sec-2.subs.1.list.0', 'ou de la confiance accordée à ses informations.', 'ou du fait de se fier à ses informations.'],
    ['legal:sec-2.subs.2.before.0', 'et effectuer une vérification indépendante avant', 'et effectuer ses propres vérifications avant'],
  ],
  'legal-b': [
    ['legal:sec-3.subs.1.list.0', 'ils sont requis pour les fonctions de base du site', 'ils sont requis pour le fonctionnement de base du site'],
    ['legal:sec-3.subs.1.list.1', 'et les sources d’accès,', 'et les sources de trafic,'],
    ['legal:sec-3.subs.2.list.2', 'l’utilisation du mode de navigation incognito ou privée limite l’enregistrement des fichiers de suivi', 'l’utilisation du mode incognito ou de la navigation privée limite le stockage des fichiers de suivi'],
    ['legal:sec-3.subs.2.after.0', 'peut affecter le fonctionnement de certaines fonctions du site', 'peut affecter certaines fonctionnalités du site'],
    ['legal:sec-4.subs.0.before.0', 'à titre d’exemple et sans s’y limiter', 'à titre d’exemple et de façon non exhaustive'],
    ['legal:sec-4.subs.2.before.0', 'porte atteinte à des droits de propriété intellectuelle qui vous appartiennent ou qui appartiennent aux personnes que vous représentez', 'porte atteinte à des droits de propriété intellectuelle dont vous-même ou les personnes que vous représentez êtes titulaires'],
    ['legal:sec-4.subs.2.list.0', 'l’atteinte alléguée, et la qualité', 'l’atteinte alléguée et la qualité'],
    ['legal:sec-4.subs.2.after.0', 'sera établi, en informant l’auteur du signalement du résultat.', 'sera établi, et informerons l’auteur du signalement de la suite donnée.'],
    ['legal:sec-5.lead', 'et les sites des événements et des établissements touristiques', 'et les sites web des événements et des établissements touristiques'],
    ['legal:sec-5.lead', 'uniquement pour la commodité des visiteurs et l’enrichissement du contenu.', 'uniquement pour faciliter la tâche des visiteurs et enrichir le contenu.'],
    ['legal:sec-5.subs.0.list.0', 'le contenu de l’entité concernée', 'le contenu de l’entité vers laquelle il renvoie'],
  ],
  'cards-a': [
    ['ahsa-house-museum.summary', 'une ancienne maison d’Al-Ahsa', 'une maison ancienne d’Al-Ahsa'],
    ['baiah.summary', 'et elle est ainsi devenue un symbole', 'et la maison est ainsi devenue un symbole'],
    ['bubakr-ribat.summary', 'pour héberger les étudiants en sciences religieuses,', 'pour héberger les étudiants,'],
    ['dar-alturath.summary', 'Une maison dans le style ancien d’Al-Ahsa', 'Une maison dans l’ancien style d’Al-Ahsa'],
    ['delfoon-lake.summary', 'formés en période de pluies', 'qui se forment en période de pluies'],
    ['duqat-algharash.summary', 'l’un des sites les plus connus de cet artisanat dans le royaume.', 'l’un des lieux les plus connus du royaume pour cet artisanat.'],
    ['hamidiyah-souq.summary', 'Il ne fonctionne plus comme souk ; il abrite aujourd’hui Sharq Restaurant.', 'Le souk n’y est plus en activité ; le bâtiment abrite aujourd’hui le Sharq Restaurant.'],
    ['hubail-lake.summary', 'formé par les eaux de drainage agricole des fermes de l’oasis.', 'formé par les eaux de drainage des fermes de l’oasis.'],
    ['hubaish.summary', 'qui a accueilli les leçons du cheikh Abdulaziz Al-Alji.', 'où le cheikh Abdulaziz Al-Alji donnait ses leçons.'],
    ['kanzan-park.summary', 'luge de montagne', 'glisse en montagne'],
  ],
  'cards-b': [
    ['koot-park.summary', 'l’un des parcs du projet « Humanisation des villes »', 'qui fait partie du projet « Humanisation des villes »'],
    ['muhairis.summary', 'Un petit fort de surveillance', 'Un petit fort de guet'],
    ['musa-park.summary', 'avec des jeux qui associent les enfants en situation de handicap à leurs camarades.', 'avec des jeux inclusifs où les enfants en situation de handicap jouent aux côtés de leurs camarades.'],
    ['palm-village.summary', 'Une destination saisonnière organisée par', 'Une destination saisonnière mise en place par'],
    ['qaisariyah.summary', 'Un souk traditionnel vieux de plus de deux siècles, l’un des plus anciens souks populaires et patrimoniaux d’Al-Ahsa, et une destination pour l’artisanat et les produits locaux.', 'Vieux de plus de deux siècles, ce souk compte parmi les plus anciens souks populaires et traditionnels d’Al-Ahsa ; on y vient pour l’artisanat et les produits locaux.'],
    ['qubba-mosque.summary', 'du Qasr Ibrahim, l’un de ses éléments architecturaux les plus remarquables.', 'du Qasr Ibrahim, dont elle est l’un des éléments architecturaux les plus remarquables.'],
    ['tahimiyah-e.summary', 'Une ancienne mosquée en terre crue', 'Une mosquée ancienne en terre crue'],
    ['tahimiyah-s.summary', 'L’une des anciennes mosquées en terre crue', 'L’une des mosquées anciennes en terre crue'],
    ['thulaim.summary', 'Le premier site d’Al-Ahsa à son entrée nord,', 'Le premier site d’Al-Ahsa que l’on rencontre en arrivant par le nord,'],
    ['umzurainiq.summary', 'elle a été restaurée par le projet des mosquées historiques.', 'elle a été restaurée grâce au projet des mosquées historiques.'],
    ['uqair-beach.summary', 'l’une des plus anciennes destinations estivales au bord du golfe Arabique.', 'l’un des plus anciens lieux de villégiature estivale au bord du golfe Arabique.'],
    ['women-souq.summary', 'et c’est l’une des scènes vivantes du commerce populaire de la ville.', 'et il offre un aperçu vivant du commerce populaire de la ville.'],
  ],
};

const pending = [];
for (const [page, edits] of Object.entries(EDITS)) {
  const file = path.join(batchDir, page, 'fr.rev.json');
  const raw = readFileSync(file, 'utf8');
  const data = JSON.parse(raw);
  const keysBefore = Object.keys(data).join('\n');
  for (const [key, from, to] of edits) {
    if (!(key in data)) throw new Error(`${page}: missing key ${key}`);
    const v = data[key];
    const n = v.split(from).length - 1;
    if (n !== 1) throw new Error(`${page}/${key}: anchor found ${n} times: ${from}`);
    data[key] = v.replace(from, () => to);
  }
  if (Object.keys(data).join('\n') !== keysBefore) throw new Error(`${page}: keys changed`);
  pending.push([file, JSON.stringify(data, null, 2) + (raw.endsWith('\n') ? '\n' : ''), edits.length]);
}
for (const [file, out, n] of pending) {
  writeFileSync(file, out);
  console.log(`${path.basename(path.dirname(file))}: ${n} edits`);
}
