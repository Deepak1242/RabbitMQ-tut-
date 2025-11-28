import amqp from "amqplib"; 

const sendMsg = async(RoutingKey, Message) => {

try {

    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "Notification_exchange";
    const exchange_type = "topic";

    await channel.assertExchange(exchange, exchange_type, {durable: true});

    channel.publish(exchange, RoutingKey, Buffer.from(JSON.stringify(Message)));

    console.log("[x] sent ", Message);

    setTimeout(() => {
        connection.close();
    }, 3000);
    
} catch (error) {
    console.log(error);
}

}

sendMsg("Payment.successful",{paymentID: "123", "status" : "pending"});
sendMsg("Order.done",{OrderID: "123", "status" : "done"})
