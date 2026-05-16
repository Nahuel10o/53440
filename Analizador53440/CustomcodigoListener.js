import codigoListener from "./generated/codigoListener.js";

export default class CustomcodigoListener extends codigoListener {

    enterStat(ctx) {
        console.log(`Se detectó una: ${ctx.constructor.name}`);
    }

}