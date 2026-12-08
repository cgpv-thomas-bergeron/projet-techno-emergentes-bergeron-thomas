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

export const commandeBlague: CommandeBot = {
    nom: 'blague',
    async executer(interaction, env) : Promise<ReponseDiscord> {
        try {
            const reponse = await fetch(
                `https://www.blagues-api.fr/api/random`,
                {
                    headers: {
                        "Authorization": `Bearer ${env.BLAGUE_API_TOKEN}`
                    }
                }
            );

            if (!reponse.ok) {
                console.error(reponse.status);
                return Repondre("Impossible de récuperer une blague actuellement")
            }

            const blague: any = await reponse.json();
            const question = blague.joke;
            const reponseBlague = blague.answer;
            
            return Repondre(`Blague : ${question}\nReponse : ${reponseBlague}`);
        } catch (e) {
            console.error(e);
            return Repondre("Impossible de récuperer une blague actuellement.")
        }
    }
}