grammar codigo ;
prog : star+ ;
star : declaracion | funcion  ;
declaracion: 'variable' ID ( EQ valor)? PC ;
funcion: 'funcion' ID LPAREN argumentos? RPAREN LLLAVE instrucciones RLLAVE ;
variable: ID ;
argumentos : ID (COMA argumentos)? ;
instrucciones : (operacion_texto | impresion | retorno | declaracion | concatenar)* ;
operacion_texto : ID EQ transformacion LPAREN cadena RPAREN PC ;
transformacion : 'mayusculas' | 'minusculas' | 'longitud' | 'invertir' | 'reemplazar';
concatenar : ID '=' cadena '+' cadena PC ;
impresion : 'imprimir' LPAREN valor RPAREN PC ;
retorno: 'devolver' valor PC ;
valor : TEXTO | NUM | ID ;
cadena : TEXTO | ID;



//lexer
RLLAVE : '}' ;
LLLAVE : '{' ;
COMA : ',' ;
PC : ';' ;
EQ : '=' ;
ID : [a-zA-Z_][a-zA-Z0-9_]* ;
TEXTO   : '"' ( ~["\r\n] )* '"' ;
NUM : [0-9]+ ;
WS  : [ \t\r\n]+ -> skip ;
LPAREN : '(' ;
RPAREN : ')' ;
