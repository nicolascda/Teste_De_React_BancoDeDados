import styles from "./style.module.css";
import type { InputHTMLAttributes } from "react";
//Estendermos os atributos padrões do HTML para o input
interface InputPadraoProps extends InputHTMLAttributes<HTMLInputElement>
{
    //Pode adicionar propriedades customizadas no futuro se precisar InputHTMLAttributes já traz, type, placeholder, etc. 
}


export function InputPadrao({className, ...rest}:InputPadraoProps)
{
    return(
        <>
            <h1>
                <input 
                className= {`${styles.input} ${className || '' }`}
                {...rest}
                //Espalha todas as outras propriedades (placeholder, id, etc) no elemento
                />

                
            </h1>
        </>
    )
}