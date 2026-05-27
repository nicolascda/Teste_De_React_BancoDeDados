import styles from "./style.module.css";
import type {ButtonHTMLAttributes} from "react";
/*Type Script*/ 
//Estender os atributos padrões do HTML para o botão padrão
interface BotaoPadraoProps extends ButtonHTMLAttributes<HTMLButtonElement>
{
    //Children já é coberto pelo buttonHTMLAttributes
    //Representará o texto de dentro do botão (ex: Inserir Curso)
}

export function BotaoPadrao({className, children, ...rest}:BotaoPadraoProps){

    return(
        /*Estrutura HTML */
        <>
            
            <button className={`${styles.botao} ${className || ''}`}>
                {children}
            </button>
        </>
    )
}