    import { InteractionResponseType } from "discord-interactions";
    import { CommandeBot, InteractionCommandeSlash, ReponseDiscord } from "../types";

    export const commandePing: CommandeBot = {
        nom: 'ping',
        executer(interaction: InteractionCommandeSlash) : ReponseDiscord {
            return {
                type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
                data : {
                    content: "PONG"
                }
            }
        }
    }