import "express-session";

declare module "express-session" {
  interface SessionData {
    aluno: string;
    notas: number[];
    flash: string | null;
  }
}
