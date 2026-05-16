// Generated from c:/Users/nahue/Trabajo analizador/Analizador53440/codigo.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import codigoListener from './codigoListener.js';
import codigoVisitor from './codigoVisitor.js';

const serializedATN = [4,1,21,105,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
2,13,7,13,1,0,4,0,30,8,0,11,0,12,0,31,1,1,1,1,3,1,36,8,1,1,2,1,2,1,2,1,2,
3,2,42,8,2,1,2,1,2,1,3,1,3,1,3,1,3,3,3,50,8,3,1,3,1,3,1,3,1,3,1,3,1,4,1,
4,1,5,1,5,1,5,3,5,62,8,5,1,6,1,6,1,6,1,6,1,6,5,6,69,8,6,10,6,12,6,72,9,6,
1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,7,1,8,1,8,1,9,1,9,1,9,1,9,1,9,1,9,1,9,1,10,
1,10,1,10,1,10,1,10,1,10,1,11,1,11,1,11,1,11,1,12,1,12,1,13,1,13,1,13,0,
0,14,0,2,4,6,8,10,12,14,16,18,20,22,24,26,0,3,1,0,3,7,1,0,16,18,1,0,16,17,
100,0,29,1,0,0,0,2,35,1,0,0,0,4,37,1,0,0,0,6,45,1,0,0,0,8,56,1,0,0,0,10,
58,1,0,0,0,12,70,1,0,0,0,14,73,1,0,0,0,16,81,1,0,0,0,18,83,1,0,0,0,20,90,
1,0,0,0,22,96,1,0,0,0,24,100,1,0,0,0,26,102,1,0,0,0,28,30,3,2,1,0,29,28,
1,0,0,0,30,31,1,0,0,0,31,29,1,0,0,0,31,32,1,0,0,0,32,1,1,0,0,0,33,36,3,4,
2,0,34,36,3,6,3,0,35,33,1,0,0,0,35,34,1,0,0,0,36,3,1,0,0,0,37,38,5,1,0,0,
38,41,5,16,0,0,39,40,5,15,0,0,40,42,3,24,12,0,41,39,1,0,0,0,41,42,1,0,0,
0,42,43,1,0,0,0,43,44,5,14,0,0,44,5,1,0,0,0,45,46,5,2,0,0,46,47,5,16,0,0,
47,49,5,20,0,0,48,50,3,10,5,0,49,48,1,0,0,0,49,50,1,0,0,0,50,51,1,0,0,0,
51,52,5,21,0,0,52,53,5,12,0,0,53,54,3,12,6,0,54,55,5,11,0,0,55,7,1,0,0,0,
56,57,5,16,0,0,57,9,1,0,0,0,58,61,5,16,0,0,59,60,5,13,0,0,60,62,3,10,5,0,
61,59,1,0,0,0,61,62,1,0,0,0,62,11,1,0,0,0,63,69,3,14,7,0,64,69,3,20,10,0,
65,69,3,22,11,0,66,69,3,4,2,0,67,69,3,18,9,0,68,63,1,0,0,0,68,64,1,0,0,0,
68,65,1,0,0,0,68,66,1,0,0,0,68,67,1,0,0,0,69,72,1,0,0,0,70,68,1,0,0,0,70,
71,1,0,0,0,71,13,1,0,0,0,72,70,1,0,0,0,73,74,5,16,0,0,74,75,5,15,0,0,75,
76,3,16,8,0,76,77,5,20,0,0,77,78,3,26,13,0,78,79,5,21,0,0,79,80,5,14,0,0,
80,15,1,0,0,0,81,82,7,0,0,0,82,17,1,0,0,0,83,84,5,16,0,0,84,85,5,15,0,0,
85,86,3,26,13,0,86,87,5,8,0,0,87,88,3,26,13,0,88,89,5,14,0,0,89,19,1,0,0,
0,90,91,5,9,0,0,91,92,5,20,0,0,92,93,3,24,12,0,93,94,5,21,0,0,94,95,5,14,
0,0,95,21,1,0,0,0,96,97,5,10,0,0,97,98,3,24,12,0,98,99,5,14,0,0,99,23,1,
0,0,0,100,101,7,1,0,0,101,25,1,0,0,0,102,103,7,2,0,0,103,27,1,0,0,0,7,31,
35,41,49,61,68,70];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class codigoParser extends antlr4.Parser {

    static grammarFileName = "codigo.g4";
    static literalNames = [ null, "'variable'", "'funcion'", "'mayusculas'", 
                            "'minusculas'", "'longitud'", "'invertir'", 
                            "'reemplazar'", "'+'", "'imprimir'", "'devolver'", 
                            "'}'", "'{'", "','", "';'", "'='", null, null, 
                            null, null, "'('", "')'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null, 
                             null, null, null, "RLLAVE", "LLLAVE", "COMA", 
                             "PC", "EQ", "ID", "TEXTO", "NUM", "WS", "LPAREN", 
                             "RPAREN" ];
    static ruleNames = [ "prog", "star", "declaracion", "funcion", "variable", 
                         "argumentos", "instrucciones", "operacion_texto", 
                         "transformacion", "concatenar", "impresion", "retorno", 
                         "valor", "cadena" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = codigoParser.ruleNames;
        this.literalNames = codigoParser.literalNames;
        this.symbolicNames = codigoParser.symbolicNames;
    }



	prog() {
	    let localctx = new ProgContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, codigoParser.RULE_prog);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 29; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 28;
	            this.star();
	            this.state = 31; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===1 || _la===2);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	star() {
	    let localctx = new StarContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, codigoParser.RULE_star);
	    try {
	        this.state = 35;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 1:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 33;
	            this.declaracion();
	            break;
	        case 2:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 34;
	            this.funcion();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	declaracion() {
	    let localctx = new DeclaracionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, codigoParser.RULE_declaracion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 37;
	        this.match(codigoParser.T__0);
	        this.state = 38;
	        this.match(codigoParser.ID);
	        this.state = 41;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===15) {
	            this.state = 39;
	            this.match(codigoParser.EQ);
	            this.state = 40;
	            this.valor();
	        }

	        this.state = 43;
	        this.match(codigoParser.PC);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	funcion() {
	    let localctx = new FuncionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, codigoParser.RULE_funcion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 45;
	        this.match(codigoParser.T__1);
	        this.state = 46;
	        this.match(codigoParser.ID);
	        this.state = 47;
	        this.match(codigoParser.LPAREN);
	        this.state = 49;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===16) {
	            this.state = 48;
	            this.argumentos();
	        }

	        this.state = 51;
	        this.match(codigoParser.RPAREN);
	        this.state = 52;
	        this.match(codigoParser.LLLAVE);
	        this.state = 53;
	        this.instrucciones();
	        this.state = 54;
	        this.match(codigoParser.RLLAVE);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	variable() {
	    let localctx = new VariableContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, codigoParser.RULE_variable);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 56;
	        this.match(codigoParser.ID);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	argumentos() {
	    let localctx = new ArgumentosContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, codigoParser.RULE_argumentos);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 58;
	        this.match(codigoParser.ID);
	        this.state = 61;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===13) {
	            this.state = 59;
	            this.match(codigoParser.COMA);
	            this.state = 60;
	            this.argumentos();
	        }

	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	instrucciones() {
	    let localctx = new InstruccionesContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, codigoParser.RULE_instrucciones);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 70;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 67074) !== 0)) {
	            this.state = 68;
	            this._errHandler.sync(this);
	            var la_ = this._interp.adaptivePredict(this._input,5,this._ctx);
	            switch(la_) {
	            case 1:
	                this.state = 63;
	                this.operacion_texto();
	                break;

	            case 2:
	                this.state = 64;
	                this.impresion();
	                break;

	            case 3:
	                this.state = 65;
	                this.retorno();
	                break;

	            case 4:
	                this.state = 66;
	                this.declaracion();
	                break;

	            case 5:
	                this.state = 67;
	                this.concatenar();
	                break;

	            }
	            this.state = 72;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	operacion_texto() {
	    let localctx = new Operacion_textoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, codigoParser.RULE_operacion_texto);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 73;
	        this.match(codigoParser.ID);
	        this.state = 74;
	        this.match(codigoParser.EQ);
	        this.state = 75;
	        this.transformacion();
	        this.state = 76;
	        this.match(codigoParser.LPAREN);
	        this.state = 77;
	        this.cadena();
	        this.state = 78;
	        this.match(codigoParser.RPAREN);
	        this.state = 79;
	        this.match(codigoParser.PC);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	transformacion() {
	    let localctx = new TransformacionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, codigoParser.RULE_transformacion);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 81;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 248) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	concatenar() {
	    let localctx = new ConcatenarContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, codigoParser.RULE_concatenar);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 83;
	        this.match(codigoParser.ID);
	        this.state = 84;
	        this.match(codigoParser.EQ);
	        this.state = 85;
	        this.cadena();
	        this.state = 86;
	        this.match(codigoParser.T__7);
	        this.state = 87;
	        this.cadena();
	        this.state = 88;
	        this.match(codigoParser.PC);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	impresion() {
	    let localctx = new ImpresionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, codigoParser.RULE_impresion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 90;
	        this.match(codigoParser.T__8);
	        this.state = 91;
	        this.match(codigoParser.LPAREN);
	        this.state = 92;
	        this.valor();
	        this.state = 93;
	        this.match(codigoParser.RPAREN);
	        this.state = 94;
	        this.match(codigoParser.PC);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	retorno() {
	    let localctx = new RetornoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, codigoParser.RULE_retorno);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 96;
	        this.match(codigoParser.T__9);
	        this.state = 97;
	        this.valor();
	        this.state = 98;
	        this.match(codigoParser.PC);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	valor() {
	    let localctx = new ValorContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 24, codigoParser.RULE_valor);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 100;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 458752) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	cadena() {
	    let localctx = new CadenaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 26, codigoParser.RULE_cadena);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 102;
	        _la = this._input.LA(1);
	        if(!(_la===16 || _la===17)) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

codigoParser.EOF = antlr4.Token.EOF;
codigoParser.T__0 = 1;
codigoParser.T__1 = 2;
codigoParser.T__2 = 3;
codigoParser.T__3 = 4;
codigoParser.T__4 = 5;
codigoParser.T__5 = 6;
codigoParser.T__6 = 7;
codigoParser.T__7 = 8;
codigoParser.T__8 = 9;
codigoParser.T__9 = 10;
codigoParser.RLLAVE = 11;
codigoParser.LLLAVE = 12;
codigoParser.COMA = 13;
codigoParser.PC = 14;
codigoParser.EQ = 15;
codigoParser.ID = 16;
codigoParser.TEXTO = 17;
codigoParser.NUM = 18;
codigoParser.WS = 19;
codigoParser.LPAREN = 20;
codigoParser.RPAREN = 21;

codigoParser.RULE_prog = 0;
codigoParser.RULE_star = 1;
codigoParser.RULE_declaracion = 2;
codigoParser.RULE_funcion = 3;
codigoParser.RULE_variable = 4;
codigoParser.RULE_argumentos = 5;
codigoParser.RULE_instrucciones = 6;
codigoParser.RULE_operacion_texto = 7;
codigoParser.RULE_transformacion = 8;
codigoParser.RULE_concatenar = 9;
codigoParser.RULE_impresion = 10;
codigoParser.RULE_retorno = 11;
codigoParser.RULE_valor = 12;
codigoParser.RULE_cadena = 13;

class ProgContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_prog;
    }

	star = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StarContext);
	    } else {
	        return this.getTypedRuleContext(StarContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterProg(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitProg(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitProg(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StarContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_star;
    }

	declaracion() {
	    return this.getTypedRuleContext(DeclaracionContext,0);
	};

	funcion() {
	    return this.getTypedRuleContext(FuncionContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterStar(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitStar(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitStar(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class DeclaracionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_declaracion;
    }

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	PC() {
	    return this.getToken(codigoParser.PC, 0);
	};

	EQ() {
	    return this.getToken(codigoParser.EQ, 0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterDeclaracion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitDeclaracion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitDeclaracion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class FuncionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_funcion;
    }

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	LPAREN() {
	    return this.getToken(codigoParser.LPAREN, 0);
	};

	RPAREN() {
	    return this.getToken(codigoParser.RPAREN, 0);
	};

	LLLAVE() {
	    return this.getToken(codigoParser.LLLAVE, 0);
	};

	instrucciones() {
	    return this.getTypedRuleContext(InstruccionesContext,0);
	};

	RLLAVE() {
	    return this.getToken(codigoParser.RLLAVE, 0);
	};

	argumentos() {
	    return this.getTypedRuleContext(ArgumentosContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterFuncion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitFuncion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitFuncion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class VariableContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_variable;
    }

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterVariable(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitVariable(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitVariable(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ArgumentosContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_argumentos;
    }

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	COMA() {
	    return this.getToken(codigoParser.COMA, 0);
	};

	argumentos() {
	    return this.getTypedRuleContext(ArgumentosContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterArgumentos(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitArgumentos(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitArgumentos(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class InstruccionesContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_instrucciones;
    }

	operacion_texto = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(Operacion_textoContext);
	    } else {
	        return this.getTypedRuleContext(Operacion_textoContext,i);
	    }
	};

	impresion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ImpresionContext);
	    } else {
	        return this.getTypedRuleContext(ImpresionContext,i);
	    }
	};

	retorno = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(RetornoContext);
	    } else {
	        return this.getTypedRuleContext(RetornoContext,i);
	    }
	};

	declaracion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(DeclaracionContext);
	    } else {
	        return this.getTypedRuleContext(DeclaracionContext,i);
	    }
	};

	concatenar = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ConcatenarContext);
	    } else {
	        return this.getTypedRuleContext(ConcatenarContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterInstrucciones(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitInstrucciones(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitInstrucciones(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class Operacion_textoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_operacion_texto;
    }

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	EQ() {
	    return this.getToken(codigoParser.EQ, 0);
	};

	transformacion() {
	    return this.getTypedRuleContext(TransformacionContext,0);
	};

	LPAREN() {
	    return this.getToken(codigoParser.LPAREN, 0);
	};

	cadena() {
	    return this.getTypedRuleContext(CadenaContext,0);
	};

	RPAREN() {
	    return this.getToken(codigoParser.RPAREN, 0);
	};

	PC() {
	    return this.getToken(codigoParser.PC, 0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterOperacion_texto(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitOperacion_texto(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitOperacion_texto(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class TransformacionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_transformacion;
    }


	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterTransformacion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitTransformacion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitTransformacion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ConcatenarContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_concatenar;
    }

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	EQ() {
	    return this.getToken(codigoParser.EQ, 0);
	};

	cadena = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(CadenaContext);
	    } else {
	        return this.getTypedRuleContext(CadenaContext,i);
	    }
	};

	PC() {
	    return this.getToken(codigoParser.PC, 0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterConcatenar(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitConcatenar(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitConcatenar(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ImpresionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_impresion;
    }

	LPAREN() {
	    return this.getToken(codigoParser.LPAREN, 0);
	};

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	RPAREN() {
	    return this.getToken(codigoParser.RPAREN, 0);
	};

	PC() {
	    return this.getToken(codigoParser.PC, 0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterImpresion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitImpresion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitImpresion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class RetornoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_retorno;
    }

	valor() {
	    return this.getTypedRuleContext(ValorContext,0);
	};

	PC() {
	    return this.getToken(codigoParser.PC, 0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterRetorno(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitRetorno(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitRetorno(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ValorContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_valor;
    }

	TEXTO() {
	    return this.getToken(codigoParser.TEXTO, 0);
	};

	NUM() {
	    return this.getToken(codigoParser.NUM, 0);
	};

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterValor(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitValor(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitValor(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CadenaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = codigoParser.RULE_cadena;
    }

	TEXTO() {
	    return this.getToken(codigoParser.TEXTO, 0);
	};

	ID() {
	    return this.getToken(codigoParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.enterCadena(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof codigoListener ) {
	        listener.exitCadena(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof codigoVisitor ) {
	        return visitor.visitCadena(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




codigoParser.ProgContext = ProgContext; 
codigoParser.StarContext = StarContext; 
codigoParser.DeclaracionContext = DeclaracionContext; 
codigoParser.FuncionContext = FuncionContext; 
codigoParser.VariableContext = VariableContext; 
codigoParser.ArgumentosContext = ArgumentosContext; 
codigoParser.InstruccionesContext = InstruccionesContext; 
codigoParser.Operacion_textoContext = Operacion_textoContext; 
codigoParser.TransformacionContext = TransformacionContext; 
codigoParser.ConcatenarContext = ConcatenarContext; 
codigoParser.ImpresionContext = ImpresionContext; 
codigoParser.RetornoContext = RetornoContext; 
codigoParser.ValorContext = ValorContext; 
codigoParser.CadenaContext = CadenaContext; 
