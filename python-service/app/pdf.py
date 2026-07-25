import fitz
import docx2txt
import os


def extract_text(file_path: str):

    extension = os.path.splitext(file_path)[1].lower()

    # -----------------------------
    # PDF
    # -----------------------------
    if extension == ".pdf":

        doc = fitz.open(file_path)

        pages = []
        full_text = ""

        for index, page in enumerate(doc):

            text = page.get_text()

            pages.append({
                "pageNumber": index + 1,
                "text": text
            })

            full_text += text + "\n"

        doc.close()

        return {
            "pageCount": len(pages),
            "pages": pages,
            "text": full_text
        }

    # -----------------------------
    # DOCX
    # -----------------------------
    elif extension == ".docx":

        text = docx2txt.process(file_path)

        print("========== DOCX TEXT ==========")
        print(text)
        print("================================")

        return {
            "pageCount": 1,
            "pages": [
                {
                    "pageNumber": 1,
                    "text": text
                }
            ],
            "text": text
        }

    else:
        raise Exception("Unsupported file type")