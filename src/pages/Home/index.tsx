import styles from "./style.module.css";
import { Container } from "../../components/Container";
import { BotaoPadrao } from "../../components/BotaoPadrao";
import { InputPadrao } from "../../components/InputPadrao";
import { MainForm } from "../../MainForm";
import { ListaCursos, type Curso } from "../../ListaCursos";
import { useState, useEffect } from "react";


export function Home(){
    const [cursos, setCursos] = useState<Curso[]>(() => {
        const cursosSalvos = localStorage.getItem('cursosLocalStorage');

        if (cursosSalvos) {
            return JSON.parse(cursosSalvos)
        } // fim se
        return[];
    });

    const[cursoEmEdicao, setCursoEmEdicao] = useState<Curso | null>(null)

    useEffect(() => {
        localStorage.setItem('cursosLocalStorage', JSON.stringify(cursos))
    }, [cursos]);
    //função agora calcula o ID automaticamente

    const adicionarCurso = (novoCurso: Curso) => {
        setCursos((cursosAtuais) => {
            const maiorIdAtual = cursosAtuais.length>0?Math.max(...cursosAtuais.map(curso=>Number(curso.id))):0;
            const cursoFinal = {...novoCurso, id: String(maiorIdAtual + 1)};

            return[...cursosAtuais, cursoFinal];
        });// fim setCursos
    } //fim novoCurso

    const excluirCurso = (id: string) =>{
        const cursoAtualizado = cursos.filter((curso) => String(curso.id) !== String(id))
        setCursos(cursoAtualizado);
    };
    const editarCurso = (curso: Curso) => {
        setCursoEmEdicao(curso);
    }
    const atualizarCurso = (cursoAtualizado:Curso) => {
        const cursoAtualizados = cursos.map((curso) => String(curso.id) === String(cursoAtualizado.id)?cursoAtualizado:curso)
        setCursos(cursoAtualizados);
        setCursoEmEdicao(null);
    }

    return(
        <>
            <Container>
                {/* <h1>Olá do Home usando Container</h1>
                <BotaoPadrao> Inserir Curso</BotaoPadrao>
                <InputPadrao/> */}
                <MainForm
                aoAdicionar={adicionarCurso}
                aoAtualizar={atualizarCurso}
                cursoEmEdicao={cursoEmEdicao}
                />

                <ListaCursos
                cursos={cursos}
                aoEditar={editarCurso}
                aoExcluir={excluirCurso}
                />
                {/* <ListaCursos/> */}
            </Container>
        </>
    )
}