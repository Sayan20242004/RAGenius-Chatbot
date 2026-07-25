import { EXTENSIONS } from "./constants";

export function resolveExtensions(

    question: string

): string[] {

    const q = question.toLowerCase();

    const matches: string[] = [];

    for (const [extension, aliases] of Object.entries(EXTENSIONS)) {

        for (const alias of aliases) {

            if (q.includes(alias.toLowerCase())) {

                matches.push(extension);

                break;

            }

        }

    }

    return matches;

}