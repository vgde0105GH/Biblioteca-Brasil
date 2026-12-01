export interface ConfiguracaoGoogle { clientId: string; nonce: string; }
export interface RespostaGoogle { credential: string; }

declare global {
  interface Window {
    google?: {
      accounts: { id: {
        initialize: (opcoes: { client_id: string; nonce: string; callback: (resposta: RespostaGoogle) => void; auto_select: boolean }) => void;
        renderButton: (elemento: HTMLElement, opcoes: { theme: string; size: string; text: string; shape: string; width: number; locale: string }) => void;
      } };
    };
  }
}
