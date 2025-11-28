import amqp from "amqplib"

const paymentProcess = async () =>{

    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();
    const exchange = "Notification_exchange";
    
    channel.assertExchange(exchange, "topic", {durable:true});


    //!! connect with queue

    await channel.assertQueue("Payment_Notification", {durable:false});

    await channel.bindQueue("Payment_Notification", exchange , "Payment.*");


    channel.consume("Payment_Notification",(message)=>{

        console.log(JSON.parse(message.content));
        
        channel.ack(message);
    });


}

paymentProcess();