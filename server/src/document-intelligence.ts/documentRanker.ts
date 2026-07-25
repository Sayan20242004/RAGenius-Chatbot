import {

    UploadedDocument,

    DocumentMatch

} from "./types";

export function rankDocuments(

    candidates: UploadedDocument[],

    question: string

): DocumentMatch[] {

    const q = question.toLowerCase();

    const scores = new Map<string, DocumentMatch>();

    for (const document of candidates) {

        let score = 0;

        if (

            q.includes(

                document.name.toLowerCase()

            )

        ) score += 100;

        document.aliases?.forEach(alias => {

            if (

                q.includes(alias.toLowerCase())

            ) {

                score += 25;

            }

        });

        document.entities?.forEach(entity => {

            if (

                q.includes(entity.toLowerCase())

            ) {

                score += 20;

            }

        });

        document.topics?.forEach(topic => {

            if (

                q.includes(topic.toLowerCase())

            ) {

                score += 15;

            }

        });

        if (

            score > 0

        ) {

            scores.set(

                document.id,

                {

                    document,

                    score,

                    reason: "matched"

                }

            );

        }

    }

    return [...scores.values()]

        .sort(

            (a,b)=>

                b.score-a.score

        );

}