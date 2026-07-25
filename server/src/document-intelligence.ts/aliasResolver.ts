import { UploadedDocument } from "./types";

export function generateAliases(

    document: UploadedDocument

): string[] {

    const aliases = new Set<string>();

    const filename = document.name
        .replace(/\.[^/.]+$/, "")
        .toLowerCase();

    aliases.add(filename);

    const words = filename.split(/[\s_\-.]+/);

    words.forEach(word => aliases.add(word));

    aliases.add(document.extension);

    if (document.extension === "pdf") {

        aliases.add("pdf");

        aliases.add("pdf resume");

        aliases.add("pdf document");

    }

    if (document.extension === "docx") {

        aliases.add("word");

        aliases.add("word resume");

        aliases.add("word document");

        aliases.add("document");

    }

    document.keywords?.forEach(k =>
        aliases.add(k.toLowerCase())
    );

    document.entities?.forEach(e =>
        aliases.add(e.toLowerCase())
    );

    document.topics?.forEach(t =>
        aliases.add(t.toLowerCase())
    );

    return [...aliases];

}