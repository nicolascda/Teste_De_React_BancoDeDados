import styles from "./style.module.css";
import { Container } from "../components/Container";
import { InputPadrao } from "../components/InputPadrao";
import { BotaoPadrao } from "../components/BotaoPadrao";
import { useState, useEffect } from "react";

// Definição dos campos controlados da Locadora
interface DadosLocadora {
    nome: string;
    genero: string;
    idadeMinima: string; 
    multiplayer: string;
}

interface MainFormProps {
    aoAdicionar: (item: any) => void;
    aoAtualizar: (item: any) => void;
    cursoEmEdicao: any | null; 
    estaCarregando?: boolean; // Captura se a requisição de 10s está acontecendo
}

export function MainForm({ aoAdicionar, aoAtualizar, cursoEmEdicao, estaCarregando = false }: MainFormProps) {
    
    // Estado inicial sincronizado com as colunas da tabela
    const [dadosItem, setDadosItem] = useState<DadosLocadora>({
        nome: '',
        genero: '',
        idadeMinima: '',
        multiplayer: ''
    });

    // Controla o preenchimento automático em caso de edição futura
    useEffect(() => {
        if (cursoEmEdicao) {
            setDadosItem({
                nome: cursoEmEdicao.nome,
                genero: cursoEmEdicao.genero,
                idadeMinima: String(cursoEmEdicao.idadeMinima),
                multiplayer: cursoEmEdicao.multiplayer
            });
        } else {
            setDadosItem({ nome: '', genero: '', idadeMinima: '', multiplayer: '' });
        } 
    }, [cursoEmEdicao]);

    // Atualiza o estado dinamicamente através do atributo 'name' do input
    const lidarComMudanca = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setDadosItem({
            ...dadosItem,
            [e.target.name]: e.target.value,
        });
    };

    const cadastrarItem = (e: any) => {
        e.preventDefault();
        
        const itemDados = {
            nome: dadosItem.nome,
            genero: dadosItem.genero,
            idadeMinima: dadosItem.idadeMinima,
            multiplayer: dadosItem.multiplayer
        };

        if (cursoEmEdicao) {
            aoAtualizar({ id: cursoEmEdicao.id, ...itemDados });
        } else {
            console.log("Inclusão Locadora em formato JSON 🧙:\n", JSON.stringify(itemDados, null, 2));
            aoAdicionar(itemDados);
        }

        setDadosItem({ nome: '', genero: '', idadeMinima: '', multiplayer: '' });
    };

    return (
        <Container>
            <section className={styles.formularioContainer}>
                <h2 className={styles.titulo}>
                    {cursoEmEdicao ? 'Editar Registro' : 'Cadastrar na Locadora'}
                </h2>
                <form onSubmit={cadastrarItem}>
                    
                    {/* Campo Nome */}
                    <div className={styles.pularLinha}>
                        <label htmlFor="nome" className={styles.label}>Nome</label>
                        <InputPadrao
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Ex: Resident Evil"
                            value={dadosItem.nome}
                            onChange={lidarComMudanca}
                            disabled={estaCarregando} // Bloqueia digitação durante o envio
                            required
                        />
                    </div>

                    {/* Campo Gênero */}
                    <div className={styles.pularLinha}>
                        <label htmlFor="genero" className={styles.label}>Gênero</label>
                        <InputPadrao
                            type="text"
                            id="genero"
                            name="genero"
                            placeholder="Ex: Terror / Sobrevivência"
                            value={dadosItem.genero}
                            onChange={lidarComMudanca}
                            disabled={estaCarregando}
                            required
                        />
                    </div>

                    {/* Campo Idade Mínima */}
                    <div className={styles.pularLinha}>
                        <label htmlFor="idadeMinima" className={styles.label}>Idade Mínima</label>
                        <InputPadrao
                            type="number"
                            id="idadeMinima"
                            name="idadeMinima"
                            placeholder="Ex: 16"
                            value={dadosItem.idadeMinima}
                            onChange={lidarComMudanca}
                            disabled={estaCarregando}
                            required
                        />
                    </div>

                    {/* Campo Multiplayer */}
                    <div className={styles.pularLinha}>
                        <label htmlFor="multiplayer" className={styles.label}>Multiplayer?</label>
                        <select 
                            className={styles.estiloSelect}
                            name="multiplayer" 
                            id="multiplayer" 
                            value={dadosItem.multiplayer} 
                            onChange={lidarComMudanca}
                            disabled={estaCarregando}
                            required
                        >
                            <option value="">Selecione uma opção</option>
                            <option value="Sim">Sim</option>
                            <option value="Não">Não</option>
                            <option value="Apenas Co-op">Apenas Co-op</option>
                        </select>
                    </div>

                    {/* Altera o visual do botão dinamicamente para indicar o processamento */}
                    <BotaoPadrao className={styles.alinharBotao} type="submit" disabled={estaCarregando}> 
                        {estaCarregando ? 'Salvando no Banco (Aguarde 10s)...' : (cursoEmEdicao ? 'Salvar Alteração' : 'Cadastrar Item')}
                    </BotaoPadrao>
                </form> 
            </section>
        </Container>
    );
}
