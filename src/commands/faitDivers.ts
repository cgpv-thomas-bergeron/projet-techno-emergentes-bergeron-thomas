import { InteractionResponseType } from "discord-interactions";
import { CommandeBot, ReponseDiscord } from "../types";

function Repondre(contenu: string) : ReponseDiscord {
    return {
        type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
        data : {
            content: contenu
        }
    }
}

export const commandeFaitDiver: CommandeBot = {
    nom: 'fait',
    async executer() : Promise<ReponseDiscord> {
        try {
            const reponse = await fetch(
                `https://uselessfacts.jsph.pl/api/v2/facts/random?language=en`
            );

            const fait: any = await reponse.json();
            const texte = fait.text;
            
            return Repondre(texte);
        } catch (e) {
            console.error(e);
            return Repondre("Impossible de récuperer un fait diver actuellement.")
        }
    }
}