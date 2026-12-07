const status = "enviado";

switch (status.toLowerCase()) {
    case "preparando":
        console.log("Estamos separando seu pedido.");
        break;

    case "enviado":
        console.log("A coruja já saiu para entrega!");
        break;

    case "entregue":
        console.log("Pedido entregue. Aproveite!");
        break;

    case "cancelado":
        console.log("Pedido cancelado. Reembolso em até 5 dias.");
        break;

    default:
        console.log("Status desconhecido.");
}