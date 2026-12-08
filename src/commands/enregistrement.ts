import { CommandeBot } from "../types";
import { commandeBlague } from "./blague";
import { commandeEcho } from "./echo";
import { commandeFaitDiver } from "./faitDivers";
import { commandePing } from "./ping";
import { commandeTemperature } from "./temperature";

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