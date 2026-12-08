import { InteractionResponseType } from "discord-interactions";
import { CommandeBot, InteractionCommandeSlash, ReponseDiscord } from "../types";


// Code généré entièrement par Anthropic. (2026). Claude (version 3 décembre 2026) [Modèle massif de langage]. https://claude.ai/new
export const commandeEcho: CommandeBot = {
    nom: 'echo',
    executer(interaction: InteractionCommandeSlash) : ReponseDiscord {
        const optionTexte = interaction.data?.options?.find((opt) => opt.name === 'texte');
        const message = optionTexte ? String(optionTexte.value) : 'Aucun texte fourni.';

        return {
            type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
            data: {
                content: message,
            }
        }
    }
}