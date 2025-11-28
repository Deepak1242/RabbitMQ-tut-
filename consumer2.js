import amqp from "amqplib"

const Subconsumer = async () =>{

    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();

    //!! connect with queue

    await channel.assertQueue("subs_mail_queue", {durable:false});

    channel.consume("subs_mail_queue",(message)=>{

        console.log(JSON.parse(message.content));
        
        channel.ack(message);
    });


}

Subconsumer()