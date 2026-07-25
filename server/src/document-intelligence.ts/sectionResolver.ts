import { SECTIONS } from "./constants";

export function resolveSection(

    question: string

): string | undefined {

    const q = question.toLowerCase();

    for (const [section, words] of Object.entries(SECTIONS)) {

        for (const word of words) {

            if (q.includes(word.toLowerCase())) {

                return section;

            }

        }

    }

    return undefined;

}