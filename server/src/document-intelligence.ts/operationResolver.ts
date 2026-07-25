import { OPERATIONS } from "./constants";

export function resolveOperation(

    question: string

): string | undefined {

    const q = question.toLowerCase();

    for (const [operation, words] of Object.entries(OPERATIONS)) {

        for (const word of words) {

            if (q.includes(word.toLowerCase())) {

                return operation;

            }

        }

    }

    return undefined;

}