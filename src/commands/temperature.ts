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

export const commandeTemperature: CommandeBot = {
    nom: 'temperature',
    async executer() : Promise<ReponseDiscord> {
        try {
            const reponse = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=45.5&longitude=-73.57&current=temperature_2m,weather_code&timezone=auto`
            );

            const meteo: any = await reponse.json();
            const actuel = meteo.current;
            
            return Repondre(`Température : ${actuel.temperature_2m} °C`);
        } catch (e) {
            console.error(e);
            return Repondre("Impossible de récuperer la météo actuellement.")
        }
    }
}