import {
    SQSClient,
    SendMessageCommand
} from "@aws-sdk/client-sqs";

const sqs = new SQSClient({
    region: process.env.AWS_REGION
});

export async function enqueueDocument(payload: {

    documentId: string;

    chatId: string;

}) {

    await sqs.send(

        new SendMessageCommand({

            QueueUrl: process.env.SQS_QUEUE_URL!,

            MessageBody: JSON.stringify(payload)

        })

    );

}