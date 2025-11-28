import amqp from "amqplib"

const consumer = async () =>{

    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();

    //!! connect with queue

    await channel.assertQueue("mail_queue", {durable:false});

    channel.consume("mail_queue",(message)=>{

        console.log(JSON.parse(message.content));
        
        channel.ack(message);
    });


}

consumer()