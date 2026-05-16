import codigoVisitor from './generated/codigoVisitor.js';

export default class CustomcodigoVisitor extends codigoVisitor {
    constructor() {
        super();
        this.codigoJS = ""; 
    }
    visitProg(ctx) {
        
        return ctx.star().map(s => this.visit(s)).join('\n');
    }

    visitStar(ctx) {
        return this.visitChildren(ctx);
    }

    visitDeclaracion(ctx) {
        const id = ctx.ID().getText();
        const valor = ctx.valor() ? this.visit(ctx.valor()) : 'undefined';
        return `let ${id} = ${valor};`;
    }

    visitFuncion(ctx) {
        const id = ctx.ID().getText();
        const args = ctx.argumentos() ? this.visit(ctx.argumentos()) : '';
        const cuerpo = this.visit(ctx.instrucciones());
        return `function ${id}(${args}) {\n${cuerpo}\n} \n${id}();`;
    }

    visitArgumentos(ctx) {
        const id = ctx.ID().getText();
        if (ctx.argumentos()) {
            return `${id}, ${this.visit(ctx.argumentos())}`;
        }
        return id;
    }

    visitInstrucciones(ctx) {
        
        return ctx.children ? ctx.children.map(c => `  ${this.visit(c)}`).join('\n') : '';
    }

    visitOperacion_texto(ctx) {
        const id = ctx.ID().getText();
        const trans = ctx.transformacion().getText();
        const ops = {
            'mayusculas': `${id}.toUpperCase()`,
            'minusculas': `${id}.toLowerCase()`,
            'longitud': `${id}.length`,
            'invertir': `${id}.split("").reverse().join("")`,
            'reemplazar': `${id}`   
        };

        return `${id} = ${ops[trans] || 'null'};`;
    }
    visitConcatenar(ctx) {
        const id = ctx.ID().getText();
        const text1 = this.visit(ctx.cadena(0));
        const text2 = this.visit(ctx.cadena(1));
	  return `${id} = ${text1} + ${text2} ;`;
	}

    visitImpresion(ctx) {
        const valor = this.visit(ctx.valor());
        return `console.log(${valor});`;
    }

    visitRetorno(ctx) {
        const valor = this.visit(ctx.valor());
        return `return ${valor};`;
    }

    visitValor(ctx) {
        if (ctx.TEXTO()) return ctx.TEXTO().getText();
        if (ctx.NUM()) return ctx.NUM().getText();
        if (ctx.ID()) return ctx.ID().getText();
        return '';
    }

    visitCadena(ctx) {
        if (ctx.TEXTO()) return ctx.TEXTO().getText();
        if (ctx.ID()) return ctx.ID().getText();
        return '';
    }
}
