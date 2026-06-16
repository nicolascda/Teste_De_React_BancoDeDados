import styles from "./style.module.css";
import { Container } from "../components/Container";
import { InputPadrao } from "../components/InputPadrao";
import { Pencil, X } from "lucide-react";

/* 1. Interface atualizada com as colunas reais da sua Locadora */
export interface Curso {
    id: string;
    nome: string;
    genero: string;
    idadeMinima: number; // Tipo numérico que vem do MySQL
    multiplayer: string;
}

/* 2. Props que o componente recebe da Home */
interface ListaCursosProps {
    cursos: Curso[]; 
    aoEditar: (curso: Curso) => void; 
    aoExcluir: (id: string) => void; 
}

export function ListaCursos({ cursos, aoEditar, aoExcluir }: ListaCursosProps) {
    return (
        <>
            <Container>
                <section className={styles.listaContainer}>
                    <h2 className={styles.titulo}>Itens Cadastrados na Locadora</h2>

                    <div className={styles.buscaContainer}>
                        <InputPadrao
                            type="text"
                            placeholder="Buscar pelo Nome"
                        />
                    </div> 

                    <table className={styles.tabela}>
                        <thead>
                            <tr>
                                <th>Nome</th>
                                <th>Gênero</th>
                                <th>Classificação</th>
                                <th>Multiplayer</th>
                                <th>Ações</th>
                            </tr> 
                        </thead> 

                        <tbody>
                            {/* Se a lista estiver vazia (ex: banco de dados sem nenhum registro ainda) */}
                            {cursos.length === 0 ? (
                                <tr>
                                    <td colSpan={5} style={{ textAlign: 'center', padding: '20px', color: '#888' }}>
                                        Nenhum item encontrado no banco de dados.
                                    </td>
                                </tr>
                            ) : (
                                cursos.map((item) => (
                                    <tr key={item.id}>
                                        <td>{item.nome}</td>
                                        <td>{item.genero}</td>
                                        {/* Exibe a idade mínima com uma formatação amigável */}
                                        <td>{item.idadeMinima === 0 ? "Livre" : `${item.idadeMinima} anos`}</td>
                                        <td>{item.multiplayer}</td>
                                        <td>
                                            <button
                                                className={styles.actionButton}
                                                title="Editar"
                                                onClick={() => aoEditar(item)} 
                                            >
                                                <span> <Pencil size={18}></Pencil> </span>
                                            </button>

                                            <button
                                                className={`${styles.actionButton} ${styles.btnExcluir}`}
                                                title="Excluir"
                                                onClick={() => aoExcluir(item.id)}
                                            > 
                                                <span>
                                                    <X size={18}></X>
                                                </span>
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </section> 
            </Container>
        </>
    );
}
