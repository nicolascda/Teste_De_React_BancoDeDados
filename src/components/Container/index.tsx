import styles from "./style.module.css";
import type {ReactNode} from 'react';
/*Type Script*/ 

interface ContainerProps{
    children: ReactNode;
}

export function Container({children}:ContainerProps)
{
    /*HTML*/
    return (
        <>
        <div className={styles.container}>
            {children}
        </div>
        </>
    )
}