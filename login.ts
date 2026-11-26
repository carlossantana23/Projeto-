import "./style.css";
import type { DadosCadastro,RespostaLogin} from ".types.ts";
import { CAMINHO_PAINEL,ERROApi,buscarUsuarioLogado,cadastrarUsuario,
fazerLogin, obterToken,removerToken,salvarToken} from "./api.ts"; 
import{
    formatarCpf,
    formatarTelefone,
    senhaTemCaractereEspecial,
    senhaTemTamanhoMinimo,
    validarCadastro,
    validarEmail,
} from "./validacoes.ts";

const elemento = document.querySelector<HTMLElement>("#id")!;
