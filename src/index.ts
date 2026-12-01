import { ExtensionContext, LanguageClient, services } from "coc.nvim";

export function activate(context: ExtensionContext): void {
  const client = new LanguageClient(
    "hare",
    "Hare Language Server",
    {
      command: "hare-lsp",
      args: ["-S"],
    },
    {
      documentSelector: ["hare"],
    },
  );

  context.subscriptions.push(services.registerLanguageClient(client));
}
