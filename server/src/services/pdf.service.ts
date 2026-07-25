import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "fs";
import path from "path";

export const generatePDF = async (

    text:string

):Promise<string>=>{

    const pdf=
    await PDFDocument.create();

    const regular=
    await pdf.embedFont(
        StandardFonts.Helvetica
    );

    const bold=
    await pdf.embedFont(
        StandardFonts.HelveticaBold
    );

    let page=
    pdf.addPage([595,842]);

    let y=800;

    const fontSize=11;

    const wrapText=(text:string)=>{

        const words=text.split(" ");

        const lines=[];

        let current="";

        for(const word of words){

            if((current+word).length>90){

                lines.push(current);

                current=word+" ";

            }

            else{

                current+=word+" ";

            }

        }

        if(current)

            lines.push(current);

        return lines;

    };

    const checkPage=()=>{

        if(y<60){

            page=pdf.addPage([595,842]);

            y=800;

        }

    };

    const draw=(line:string,size=11,isBold=false)=>{

        checkPage();

        page.drawText(line,{

            x:50,

            y,

            size,

            font:isBold?bold:regular,

            color:rgb(0,0,0)

        });

        y-=18;

    };

    const paragraphs=text.split("\n");

    for(const p of paragraphs){

        const trimmed=p.trim();

        if(trimmed===""){

            y-=10;

            continue;

        }

        if(trimmed.startsWith("#")){

            draw(

                trimmed.replace(/#/g,""),

                18,

                true

            );

            y-=5;

            continue;

        }

        if(trimmed.startsWith("##")){

            draw(

                trimmed.replace(/#/g,""),

                15,

                true

            );

            continue;

        }

        const wrapped=wrapText(trimmed);

        wrapped.forEach(l=>draw(l));

    }

    const bytes=
    await pdf.save();

    const output=

    path.join(

        process.cwd(),

        "generated",

        `resume-${Date.now()}.pdf`

    );

    fs.mkdirSync(

        path.dirname(output),

        {

            recursive:true

        }

    );

    fs.writeFileSync(

        output,

        bytes

    );

    return output;

};