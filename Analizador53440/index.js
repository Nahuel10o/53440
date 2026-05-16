import codigoLexer from "./generated/codigoLexer.js";
import codigoParser from "./generated/codigoParser.js";
import CustomcodigoVisitor from "./CustomcodigoVisitor.js";
import antlr4, { CharStreams, CommonTokenStream } from "antlr4";
import readline from 'readline';
import fs from 'fs';
import vm from 'vm';

async function main() {
    
    let input;
    try {
        input = fs.readFileSync('input.txt', 'utf8');
    } catch (err) {
        console.log("Error");
        return;
    }

    // Proceso la entrada con el analizador para obtener el lexer
    let inputStream = CharStreams.fromString(input);
    let lexer = new codigoLexer(inputStream);    
    
    lexer.removeErrorListeners();
    lexer.addErrorListener({
        syntaxError(recognizer, offendingSymbol, line, column, msg) {
            console.error(`Error léxico en línea ${line}, columna ${column}: ${msg}`);
        }
    });

    const tokens = lexer.getAllTokens();
    if (tokens.length === 0) {
        console.error("No se generaron tokens. Verifica la entrada y la gramática.");
        return;
    }

    //Mostrar la tabla de tokens y lexemas
    console.log("\nTabla de Tokens y Lexemas:");
    console.log("--------------------------------------------------");
    console.log("| Lexema         | Token                         |");
    console.log("--------------------------------------------------");

    // Recorrer todos los tokens generados por el lexer
    for (let token of tokens) {
        // Obtener el nombre simbólico del token
        const tokenType = codigoLexer.symbolicNames[token.type] || `UNKNOWN (${token.type})`;
        const lexema = token.text; // Obtener el lexema (texto del token)
        console.log(`| ${lexema.padEnd(14)} | ${tokenType.padEnd(30)}|`);
    }
    console.log("--------------------------------------------------"); 

    /* Vuelve a procesar la entrada, obtener el lexer, el código tokenizado y el parser 
     * Es necesario volver a procesar la entrada porque la función getAllTokens() consume
     * todos los tokens reconocidos y vacía el lexer. */
    inputStream = CharStreams.fromString(input);
    lexer = new codigoLexer(inputStream);


    let tokenStream = new CommonTokenStream(lexer);
    let parser = new codigoParser(tokenStream);

    
    let tree = parser.prog();  /* "prog" Debe ser  el axioma definido en el archivo .g4*/

    // Verificar si se produjeron errores sintácticos */
    if (parser.syntaxErrorsCount > 0) {
        console.error("\nSe encontraron errores de sintáxis en el código.");
    } else {
        console.log("\nCódigo válido.");
        const cadena_tree = tree.toStringTree(parser.ruleNames);
        console.log(`\nÁrbol de derivación:\n ${cadena_tree}`);

        /* Traducir el codigo a javascript usando VISITOR*/

        const visitor = new CustomcodigoVisitor();
        const codigo_traducido = visitor.visit(tree);

        console.log("\nTraducción a JavaScript:\n\n" + codigo_traducido);        

        //  Ejecutar código traducido
        try { 
            console.log("Resultado de la ejecución");
            const context = {console: console};
            vm.createContext(context);
            vm.runInContext(codigo_traducido, context);            
        } catch (err) 
        {
          console.error("\nError al ejecutar el código traducido: ", err);
        }
    }
}



// Ejecuta la función principal
main();

