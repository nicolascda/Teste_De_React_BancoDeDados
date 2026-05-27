import styles from "./style.module.css";
import { Container } from "../components/Container";
import { InputPadrao } from "../components/InputPadrao";
import { BotaoPadrao } from "../components/BotaoPadrao";
import { useState, useEffect} from "react";
/* Criar interface */
interface DadosCurso{
    nomeCurso: string;
    periodo: string;
}

interface MainFormProps{
    aoAdicionar:(curso:any)=>void;
    aoAtualizar:(curso:any)=>void;
    cursoEmEdicao: any | null;
}



export function MainForm({aoAdicionar, aoAtualizar, cursoEmEdicao}:MainFormProps)
{

    const[dadosCurso, setDadosCurso] = useState<DadosCurso>({nomeCurso: ``, periodo: ``})

    useEffect(() => {
    if(cursoEmEdicao) {
        setDadosCurso({
            nomeCurso: cursoEmEdicao.nome,
            periodo: cursoEmEdicao.periodo
        });
    }
    else {
        setDadosCurso({
            nomeCurso: '',
            periodo: ''
        });
    } 
    }, [cursoEmEdicao]);
    /*lidarcomMudança trabalhando o change event. */

    const ligarComMudanca = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setDadosCurso({
            ...dadosCurso,
            [e.target.name]: e.target.value,
        })
    } //e: - representa um elemento

    const cadastrarCurso = (e: any) => {
        e.preventDefault();
        if(cursoEmEdicao)
        {
            const cursoAtualizado = {
                id: cursoEmEdicao.id,
                nome: dadosCurso.nomeCurso,
                periodo: dadosCurso.periodo
            };
            console.log("Alteração em formato JSON 👺 :\n",
                JSON.stringify(cursoAtualizado, null, 20));
            aoAtualizar(cursoAtualizado)
        }
        else {
            const cursoNovo = {
                id: "",
                nome: dadosCurso.nomeCurso,
                periodo: dadosCurso.periodo
            };
            console.log("Inclusão em formato JSON 🧙 :\n",
                JSON.stringify(cursoNovo, null, 20));
            aoAdicionar(cursoNovo);
        }

        setDadosCurso({nomeCurso: '', periodo: ''})
    }

    return (
    <> 
        <Container>
            <section className={styles.formularioContainer}>
                <h2 className={styles.titulo}>chamar curso em edição</h2>
                <form  onSubmit = {cadastrarCurso}>
                    <div className={styles.pularLinha}>
                        <label htmlFor="nomecurso" className={styles.label}> Nome do Curso
                        </label>

                        <InputPadrao
                        type="text"
                        id="nomecurso"
                        name="nomeCurso"
                        placeholder="Ex. DS"
                        value = {dadosCurso.nomeCurso}
                        onChange = {ligarComMudanca} // "chamar lidar com Mudança"
                        required
                        />
                    </div>

                    <div className={styles.pularLinha}>
                        <label htmlFor="periodo" className={styles.label}>
                            Período
                        </label>

                        <select 
                        className={styles.estiloSelect}
                        name="periodo" 
                        id="periodo" 
                        value={dadosCurso.periodo} 
                        onChange={ligarComMudanca}
                        required
                        >
                            <option value= "">Selection um Período</option>
                            <option value= "matutino">Matutino</option>
                            <option value= "vespertino">Vespertino</option>
                            <option value= "noturno">Noturno</option>
                            <option value= "integral">integeral Sesi/Senai</option>

                        </select>
                    </div>

                    <BotaoPadrao className={styles.alinharBotao}
                    type="submit"
                  
                    > 
                        {/* Curso */}
                        { cursoEmEdicao ? 'Salvar Alteração' : 'Inserir Curso' }
                    </BotaoPadrao>
                </form> 
            </section>
        </Container>
    </>
    )
}