import amqp from "amqplib";

const sendMail = async () => {
    try {

        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const exchange = "mail_exchange";
        const routingKey1 = "send_mail";
        const routingKey2 = "subs_send_mail";

        const message = { 
            to : "bhagatdeepak1242@gmail.com" ,
            from :  "demondeepak456@gmail.com", 
            subject : "Hii from Rabbit Mq",
            body : "Hello suvbscribers !"
        };

        // !! Let's connect the pieces together .. 

        await channel.assertExchange(exchange, "direct" , {durable : false});
        await channel.assertQueue("mail_queue", {durable : false});

        //?? Creating another queue

        await channel.assertQueue("subs_mail_queue", {durable : false});


        //!! Bind the queue with exchange...

        await channel.bindQueue("mail_queue", exchange, routingKey1);

        await channel.bindQueue("subs_mail_queue", exchange, routingKey2)

        channel.publish(exchange, routingKey2, Buffer.from( JSON.stringify(message)));

        console.log("Mail has been sent ", message); 

        //!! TImeOut function 

        setTimeout(() => {
            connection.close();
        }, 500);


    }catch(error){
        console.log(error);
    }
}

sendMail()