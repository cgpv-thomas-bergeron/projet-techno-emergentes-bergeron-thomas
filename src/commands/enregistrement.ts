import { CommandeBot } from "../types";
import { commandeBlague } from "./blague";
import { commandeEcho } from "./echo";
import { commandeFaitDiver } from "./faitDivers";
import { commandePing } from "./ping";
import { commandeTemperature } from "./temperature";

// Code généré entièrement par Anthropic. (2026). Claude (version 3 décembre 2026) [Modèle massif de langage]. https://claude.ai/new
const commandes = new Map<string, CommandeBot>([
    [commandeEcho.nom, commandeEcho],
    [commandePing.nom, commandePing],
    [commandeTemperature.nom, commandeTemperature],
    [commandeFaitDiver.nom, commandeFaitDiver],
    [commandeBlague.nom, commandeBlague]
]) 

export function getCommande(nom: string): CommandeBot | undefined {
    return commandes.get(nom);
}