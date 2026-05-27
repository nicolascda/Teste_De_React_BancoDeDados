import styles from "./style.module.css";
import { Container } from "../components/Container";
import { InputPadrao } from "../components/InputPadrao";
import { Pencil, X } from "lucide-react"
/*1. Tipar a interface como é o formato do curso */
export interface Curso{
    id: string;
    nome: string;
    periodo: string;
}

/*2. Definir as Props que este componente vai receber na Home */
interface ListaCursosProps{
    cursos: Curso[]; // A lista (Array) de Cursos
    aoEditar: (curso:Curso)=>void; // função que dispara se clicar no lápis
    aoExcluir: (id:string)=>void; // função que dispara se clicar no X
}
//3. Desestrutura as props na assinatura do componente.

export function ListaCursos({cursos, aoEditar, aoExcluir}:ListaCursosProps) {
    return (
        <>
            <Container>
                <section className={styles.listaContainer}>
                    <h2 className={styles.titulo}>Lista de Cursos</h2>

                    <div className={styles.buscaContainer}>
                        <InputPadrao
                            type="text"
                            placeholder="Buscar pelo Nome"
                            />
                    </div> {/*fim div buscaContainer*/}

                    <table className={styles.tabela}>
                        <thead>
                            <tr>
                                <th>Curso</th>
                                <th>Período</th>
                                <th>Ações</th>
                            </tr> 

                        </thead> 
                        {/*fim de thead */}

                        <tbody>
                            {cursos.map((curso) => (
                                <tr key={curso.id}>
                                    <td>{curso.nome}</td>
                                    <td>{curso.periodo}</td>
                                    <td>
                                        <button
                                         className={styles.actionButton}
                                         title="Editar"
                                         onClick={() => aoEditar(curso)} // gatilho de alteração
                                        >
                                            <span> <Pencil size={18}></Pencil> </span>
                                        </button>

                                        <button
                                            className={`${styles.actionButton} ${styles.btnExcluir}`}
                                            title="Excluir"
                                            onClick={() => aoExcluir(curso.id)}
                                        > 
                                            <span >
                                                <X size={18}></X>
                                            </span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </section> {/*fim da section*/}

            </Container>{ /* fim do container*/}
        </>
    )
}