import styles from "./style.module.css";
import { Container } from "../../components/Container";
import { MainForm } from "../../MainForm";
import { ListaCursos } from "../../ListaCursos";
import { useState, useEffect } from "react";
// Importa o arquivo do Axios configurado com o link do seu ngrok
import api from "../../api/api.ts"; 

export function Home() {
    // Lista de jogos que virá do banco de dados online via backend
    const [jogos, setJogos] = useState<any[]>([]);
    
    // Armazena qual jogo está selecionado para edição (usado no futuro PUT)
    const [jogoEmEdicao, setJogoEmEdicao] = useState<any | null>(null);
    
    // Controla a animação de espera de 10 segundos do servidor distante
    const [carregando, setCarregando] = useState<boolean>(false); 

    // ==========================================
    // MÉTODO GET: Executa assim que a tela abre
    // ==========================================
    useEffect(() => {
        // Substitua '/jogos' pela rota exata configurada no seu backend
        api.get('/jogos') 
            .then((response) => {
                // O Axios entrega os registros do banco dentro de response.data
                setJogos(response.data); 
            })
            .catch((error) => {
                console.error("Erro ao buscar dados da locadora:", error);
                alert("Não foi possível carregar os jogos do servidor.");
            });
    }, []);

    // ==========================================
    // MÉTODO POST: Envia os dados do formulário
    // ==========================================
    const adicionarItem = async (novoItem: any) => {
        setCarregando(true); // Trava o botão de enviar e os campos
        
        try {
            // Dispara as informações para a URL do ngrok
            const response = await api.post('/jogos', {
                nome: novoItem.nome,
                genero: novoItem.genero,
                idadeMinima: Number(novoItem.idadeMinima), // Converte texto em INT para o MySQL
                multiplayer: novoItem.multiplayer
            });

            // Adiciona na lista o jogo cadastrado (com o ID gerado pelo banco)
            setJogos((jogosAtuais) => [...jogosAtuais, response.data]);
            alert("Item cadastrado com sucesso na locadora!");
        } catch (error: any) {
            console.error("Erro ao realizar o POST:", error);
            // Captura a mensagem de erro que você escreveu no res.status().json() do backend
            const mensagemErro = error.response?.data?.message || "Erro ao conectar com o servidor.";
            alert(`Erro do Backend: ${mensagemErro}`);
        } finally {
            setCarregando(false); // Destrava a tela após o término (sucesso ou erro)
        }
    };

    // ==========================================
    // MÉTODOS PARA DESENVOLVIMENTO FUTURO (PUT / DELETE)
    // ==========================================
    const excluirItem = (id: string) => {
        // Remove apenas da tela por enquanto
        const jogosAtualizados = jogos.filter((jogo) => String(jogo.id) !== String(id));
        setJogos(jogosAtualizados);
    };

    const editarItem = (jogo: any) => {
        setJogoEmEdicao(jogo);
    };

    const atualizarItem = (jogoAtualizado: any) => {
        // Altera apenas na tela por enquanto
        const jogosAtualizados = jogos.map((jogo) => 
            String(jogo.id) === String(jogoAtualizado.id) ? jogoAtualizado : jogo
        );
        setJogos(jogosAtualizados);
        setJogoEmEdicao(null);
    };

    return (
        <>
            <Container>
                <MainForm
                    aoAdicionar={adicionarItem}
                    aoAtualizar={atualizarItem}
                    cursoEmEdicao={jogoEmEdicao} // Mantido o nome original da prop para não quebrar a ligação
                    estaCarregando={carregando} 
                />

                <ListaCursos
                    cursos={jogos} // Passa os registros da locadora para serem listados
                    aoEditar={editarItem}
                    aoExcluir={excluirItem}
                />
            </Container>
        </>
    );
}
