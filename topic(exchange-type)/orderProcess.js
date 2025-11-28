import amqp from "amqplib"

const orderProcess = async () =>{

    const connection = await amqp.connect("amqp://localhost");

    const channel = await connection.createChannel();
    const exchange = "Notification_exchange";
    
    channel.assertExchange(exchange, "topic", {durable:true});


    //!! connect with queue

    await channel.assertQueue("Order_Notification", {durable:false});

    await channel.bindQueue("Order_Notification", exchange , "Order.*");


    channel.consume("Order_Notification",(message)=>{

        console.log(JSON.parse(message.content));
        
        channel.ack(message);
    });


}

orderProcess();